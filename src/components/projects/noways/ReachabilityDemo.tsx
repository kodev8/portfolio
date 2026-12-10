import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { useMotion } from "../../../context/MotionContext";
import FirewallNotch, { type FirewallState } from "./FirewallNotch";
import { IconShape, type IconKind } from "./NodeIcon";
import { caseStudyText } from "../../../constants";
import type { PresetId } from "../../../types";
import {
  COLORS,
  ChoiceButton,
  DemoFrame,
  DemoHeading,
  MapLabel,
  NARROW_MAP,
  SettingSwitch,
  StepList,
  TravellingDot,
  toPath,
  useElementSize,
  type Point,
} from "./diagram";
import {
  CONFIG_KEYS,
  ENDPOINTS,
  GUARDED_NODES,
  PORTS,
  SAFE_CONFIG,
  findAttackPath,
  findNewExposures,
  traceConnection,
  type Connection,
  type Endpoint,
  type GuardedNode,
  type HopReason,
  type NetworkConfig,
  type NetworkNode,
  type Port,
  type Trace,
} from "./reachability";

interface Preset {
  id: PresetId;
  connection: Connection;
  config: NetworkConfig;
}

const PRESETS: Preset[] = [
  {
    id: "shopper",
    connection: { source: "internet", target: "webServer", port: 443 },
    config: SAFE_CONFIG,
  },
  {
    id: "ssh",
    connection: { source: "internet", target: "webServer", port: 22 },
    config: { ...SAFE_CONFIG, sshOpen: true },
  },
  {
    id: "publicDatabase",
    connection: { source: "internet", target: "database", port: 5432 },
    config: { ...SAFE_CONFIG, databasePublic: true },
  },
  {
    id: "analytics",
    connection: { source: "analyticsJob", target: "internet", port: 443 },
    config: SAFE_CONFIG,
  },
];

// The most telling state: one careless change, and the database is at risk.
const OPENING = PRESETS[1];

type Firewall = `${GuardedNode}Firewall`;

/** The map also draws the firewalls, which a trace only mentions in passing. */
type MapNode = NetworkNode | Firewall;

const firewallOf = (node: GuardedNode): Firewall => `${node}Firewall`;

const isGuarded = (node: MapNode): node is GuardedNode =>
  (GUARDED_NODES as MapNode[]).includes(node);

/** Where each node sits, as a fraction of the map. */
type Layout = Record<MapNode, [x: number, y: number]>;

const WIDE: Layout = {
  internet: [0.08, 0.5],
  gateway: [0.24, 0.5],
  loadBalancer: [0.33, 0.25],
  webServerFirewall: [0.46, 0.35],
  webServer: [0.56, 0.2],
  nat: [0.33, 0.8],
  databaseFirewall: [0.46, 0.65],
  database: [0.56, 0.8],
  peering: [0.68, 0.5],
  analyticsJobFirewall: [0.77, 0.5],
  analyticsJob: [0.87, 0.5],
};

const NARROW: Layout = {
  internet: [0.5, 0.06],
  gateway: [0.5, 0.2],
  loadBalancer: [0.16, 0.32],
  webServerFirewall: [0.34, 0.44],
  webServer: [0.2, 0.59],
  nat: [0.86, 0.32],
  databaseFirewall: [0.66, 0.44],
  database: [0.78, 0.59],
  peering: [0.5, 0.75],
  analyticsJobFirewall: [0.5, 0.835],
  analyticsJob: [0.5, 0.915],
};

const ICONS: Partial<Record<NetworkNode, IconKind>> = {
  internet: "internet",
  webServer: "machine",
  database: "database",
  analyticsJob: "job",
};

const ICON_RADIUS = 21;
const NODES = (Object.keys(WIDE) as MapNode[]).filter(
  (node): node is NetworkNode => !node.endsWith("Firewall")
);

/** Every way in leads to a machine's firewall, then one line to the machine. */
const wiresFor = (
  config: NetworkConfig,
  entryTo: (node: GuardedNode) => MapNode
): [MapNode, MapNode][] => {
  const web = entryTo("webServer");
  const database = entryTo("database");
  const job = entryTo("analyticsJob");
  const wires: [MapNode, MapNode][] = [
    ["internet", "gateway"],
    ["gateway", "loadBalancer"],
    ["loadBalancer", web],
    ["gateway", web],
    ["webServer", database],
  ];
  if (config.nat) wires.push(["gateway", "nat"], ["nat", "database"]);
  if (config.databasePublic) wires.push(["gateway", database]);
  if (config.peered) {
    wires.push(["peering", web], ["peering", database], ["peering", job]);
  }
  for (const node of GUARDED_NODES) {
    if (entryTo(node) !== node) wires.push([entryTo(node), node]);
  }
  return wires;
};

const isPresent = (node: NetworkNode, config: NetworkConfig) =>
  !(node === "nat" && !config.nat) && !(node === "peering" && !config.peered);

const NetworkMap = ({
  trace,
  config,
  label,
  showFirewalls,
  onSettingChange,
}: {
  trace: Trace;
  config: NetworkConfig;
  label: string;
  showFirewalls: boolean;
  onSettingChange: (setting: keyof NetworkConfig, enabled: boolean) => void;
}) => {
  const { language } = useLanguage();
  const { motion } = useMotion();
  const { ref, size } = useElementSize<SVGSVGElement>();
  const text = caseStudyText[language].reachability;

  const { width, height } = size;
  const narrow = width < NARROW_MAP;
  const layout = narrow ? NARROW : WIDE;
  const place = (node: MapNode): Point => ({
    x: layout[node][0] * width,
    y: layout[node][1] * height,
  });

  const zones = narrow
    ? [
        { name: text.shopNetwork, left: 0.03, top: 0.155, right: 0.97, bottom: 0.695 },
        {
          name: text.analyticsNetwork,
          left: 0.2,
          top: 0.795,
          right: 0.8,
          bottom: 0.995,
        },
      ]
    : [
        { name: text.shopNetwork, left: 0.2, top: 0.08, right: 0.65, bottom: 0.93 },
        {
          name: text.analyticsNetwork,
          left: 0.72,
          top: 0.28,
          right: 0.98,
          bottom: 0.72,
        },
      ];

  const traceColor = trace.verdict === "allowed" ? COLORS.good : COLORS.bad;
  const entryTo = (node: GuardedNode): MapNode =>
    showFirewalls ? firewallOf(node) : node;

  // Firewalls check what comes in, so a trace only meets the one in front of
  // the machine it ends at, and may go no further.
  const lastNode = trace.path[trace.path.length - 1];
  const target = trace.path.length > 1 && isGuarded(lastNode) ? lastNode : null;
  const stoppedAtTarget = target !== null && trace.verdict === "blocked";
  const stoppedByFirewall = stoppedAtTarget && showFirewalls;

  const tracePoints = trace.path.flatMap((node, index) => {
    if (!target || index < trace.path.length - 1) return [place(node)];
    if (stoppedByFirewall) return [place(firewallOf(target))];
    return showFirewalls ? [place(firewallOf(target)), place(target)] : [place(target)];
  });

  const stateOf = (node: GuardedNode): FirewallState => {
    if (node !== target) return "idle";
    return stoppedAtTarget ? "blocking" : "passing";
  };
  const tracePath = toPath(tracePoints);
  const end = tracePoints[tracePoints.length - 1];

  /** Where the tip of a line between two nodes goes, and which way it faces. */
  const arrowHead = (start: MapNode, finish: MapNode) => {
    const from = place(start);
    const to = place(finish);
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    return `translate(${to.x} ${to.y}) rotate(${(angle * 180) / Math.PI})`;
  };

  const labelFor = (node: NetworkNode, { x, y }: Point, radius: number) => {
    if (narrow && node === "peering")
      return { x: x + 18, y: y + 5, anchor: "start" as const };
    if (narrow && node === "internet")
      return { x: x + 30, y: y + 5, anchor: "start" as const };
    const above =
      node === "loadBalancer" ||
      (!narrow && ["webServer", "internet", "peering"].includes(node));
    return {
      x,
      y: above ? y - radius - 9 : y + radius + 18,
      anchor: "middle" as const,
    };
  };

  return (
    <div className="relative">
      <svg
        ref={ref}
        role="img"
        aria-label={label}
        className="block h-[600px] w-full sm:h-[480px]"
      >
        {width > 0 && (
          <>
            {zones.map(({ name, left, top, right, bottom }) => (
              <g key={name}>
                <rect
                  x={left * width}
                  y={top * height}
                  width={(right - left) * width}
                  height={(bottom - top) * height}
                  rx="16"
                  fill={COLORS.zone}
                  stroke="var(--room-line-strong)"
                />
                <text
                  x={left * width + 14}
                  y={top * height + 22}
                  fill={COLORS.muted}
                  className="text-[13px]"
                >
                  {name}
                </text>
              </g>
            ))}

            {wiresFor(config, entryTo).map(([from, to]) => (
              <path
                key={`${from}-${to}`}
                d={toPath([place(from), place(to)])}
                stroke={COLORS.line}
                strokeWidth="1.5"
              />
            ))}

            {tracePoints.length > 1 && (
              <>
                <path
                  d={tracePath}
                  fill="none"
                  stroke={traceColor}
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeDasharray={trace.verdict === "blocked" ? "8 7" : undefined}
                />
                {motion !== "reduced" && (
                  <TravellingDot
                    key={tracePath}
                    path={tracePath}
                    seconds={trace.path.length * 0.55}
                    radius={6}
                  />
                )}
              </>
            )}

            {/* This line skips the firewall because it only ever leaves. */}
            {config.nat && (
              <path
                d="M-13 0l-9 -5.5v11z"
                transform={arrowHead("database", "nat")}
                fill={COLORS.line}
              />
            )}
            {showFirewalls &&
              GUARDED_NODES.map((node) => (
                <path
                  key={node}
                  d={`M${-ICON_RADIUS - 2} 0l-9 -5.5v11z`}
                  transform={arrowHead(firewallOf(node), node)}
                  fill={
                    node === target && !stoppedByFirewall ? traceColor : COLORS.line
                  }
                />
              ))}

            {NODES.filter((node) => isPresent(node, config)).map((node) => {
              const point = place(node);
              const icon = ICONS[node];
              const radius = icon ? ICON_RADIUS : 11;
              const onPath =
                trace.path.includes(node) && !(node === target && stoppedByFirewall);
              const color = onPath ? traceColor : COLORS.quiet;
              return (
                <g key={node}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={radius}
                    fill={COLORS.ground}
                    stroke={color}
                    strokeWidth={onPath ? 3 : 2}
                  />
                  {icon && (
                    <g
                      transform={`translate(${point.x} ${point.y}) scale(0.95)`}
                      stroke={color}
                    >
                      <IconShape kind={icon} />
                    </g>
                  )}
                  <MapLabel {...labelFor(node, point, radius)}>
                    {text.nodes[node]}
                  </MapLabel>
                </g>
              );
            })}

            {trace.verdict === "blocked" && !stoppedByFirewall && (
              <g transform={`translate(${end.x} ${end.y})`}>
                <circle r="12" fill={COLORS.bad} />
                <path d="M-5-5l10 10m0-10l-10 10" stroke="#2a0805" strokeWidth="3" />
              </g>
            )}
          </>
        )}
      </svg>
      {showFirewalls &&
        GUARDED_NODES.map((node) => (
          <FirewallNotch
            key={node}
            node={node}
            point={place(firewallOf(node))}
            state={stateOf(node)}
            config={config}
            onToggle={onSettingChange}
          />
        ))}
    </div>
  );
};

/** A native select whose arrow we draw: the browser's hugs the border. */
const SelectField = ({
  label,
  value,
  onChange,
  className,
  children,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  className?: string;
  children: ReactNode;
}) => (
  <label className={className}>
    {label}
    <span className="relative mt-1 block">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full cursor-pointer appearance-none truncate rounded-xl border border-[var(--room-line-strong)] bg-room-ground pr-9 pl-3 text-base text-room-hi focus-visible:border-room-accent focus-visible:outline-none"
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-room-mid"
      />
    </span>
  </label>
);

const ReachabilityDemo = () => {
  const { language } = useLanguage();
  const text = caseStudyText[language].reachability;
  const [connection, setConnection] = useState<Connection>(OPENING.connection);
  const [config, setConfig] = useState<NetworkConfig>(OPENING.config);

  const [showFirewalls, setShowFirewalls] = useState(true);

  const trace = traceConnection(connection, config);
  const attackPath = findAttackPath(config);
  const exposures = findNewExposures(config);
  const changed = CONFIG_KEYS.some((key) => config[key] !== SAFE_CONFIG[key]);

  const verdict =
    trace.verdict === "allowed"
      ? text.allowed
      : trace.verdict === "same"
        ? text.same
        : `${text.blockedAt} ${text.nodes[trace.hops[trace.hops.length - 1].node]}`;

  // Two of the blocks come with a way past them, which depends on whether the
  // firewalls are on the map to be clicked.
  const explain = (reason: HopReason) =>
    reason === "databaseFirewallClosed" || reason === "databaseFirewallBlocksPeer"
      ? `${text.reasons[reason]} ${showFirewalls ? text.firewall.openOnMap : text.firewall.openBelowMap}`
      : text.reasons[reason];

  const isActive = (preset: Preset) =>
    preset.connection.source === connection.source &&
    preset.connection.target === connection.target &&
    preset.connection.port === connection.port &&
    CONFIG_KEYS.every((key) => preset.config[key] === config[key]);

  const endpointOptions = ENDPOINTS.map((endpoint) => (
    <option key={endpoint} value={endpoint}>
      {text.nodes[endpoint]}
    </option>
  ));

  return (
    <div className="flex flex-col gap-4">
      <DemoHeading title={text.title} lead={text.lead} stats={text.stats} />

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <ChoiceButton
            key={preset.id}
            pressed={isActive(preset)}
            onClick={() => {
              setConnection(preset.connection);
              setConfig(preset.config);
            }}
          >
            {text.presets[preset.id]}
          </ChoiceButton>
        ))}
      </div>

      <DemoFrame
        map={
          <>
            <label className="flex min-h-11 cursor-pointer items-center justify-end gap-2.5 border-b border-[var(--room-line)] px-4 text-sm">
              <input
                type="checkbox"
                checked={showFirewalls}
                onChange={(event) => setShowFirewalls(event.target.checked)}
                className="size-4.5 accent-room-accent scheme-dark"
              />
              {text.firewall.toggle}
            </label>
            <NetworkMap
              trace={trace}
              config={config}
              showFirewalls={showFirewalls}
              onSettingChange={(setting, enabled) =>
                setConfig({ ...config, [setting]: enabled })
              }
              label={`${text.mapLabel}. ${text.nodes[connection.source]} → ${text.nodes[connection.target]}, ${text.ports[connection.port]}: ${verdict}`}
            />
          </>
        }
        side={
          <>
            <div className="grid grid-cols-2 gap-2.5 text-sm lg:grid-cols-1">
              <SelectField
                label={text.from}
                value={connection.source}
                onChange={(source) =>
                  setConnection({ ...connection, source: source as Endpoint })
                }
              >
                {endpointOptions}
              </SelectField>
              <SelectField
                label={text.to}
                value={connection.target}
                onChange={(target) =>
                  setConnection({ ...connection, target: target as Endpoint })
                }
              >
                {endpointOptions}
              </SelectField>
              <SelectField
                label={text.port}
                value={connection.port}
                onChange={(port) =>
                  setConnection({ ...connection, port: Number(port) as Port })
                }
                className="col-span-2 lg:col-span-1"
              >
                {PORTS.map((port) => (
                  <option key={port} value={port}>
                    {text.ports[port]}
                  </option>
                ))}
              </SelectField>
            </div>
            <p
              aria-live="polite"
              className={`text-xl leading-tight font-bold ${
                trace.verdict === "allowed" ? "text-room-accent" : "text-room-danger"
              }`}
            >
              {verdict}
            </p>
            <StepList
              steps={trace.hops.map(({ node, allowed, reason }) => ({
                passed: allowed,
                title: text.nodes[node],
                text: explain(reason),
              }))}
            />
          </>
        }
      />

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {CONFIG_KEYS.map((key) => (
          <SettingSwitch
            key={key}
            checked={config[key]}
            onChange={(checked) => setConfig({ ...config, [key]: checked })}
          >
            {text.settings[key]}
          </SettingSwitch>
        ))}
      </div>

      <div className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--room-line)] px-4 py-3.5">
          <h4 className="text-base font-bold text-room-hi">{text.attackTitle}</h4>
          <p className="mt-1">
            {attackPath ? (
              <span className="text-room-danger">
                {attackPath
                  .map(
                    ({ node, port }) => text.nodes[node] + (port ? ` (${port})` : "")
                  )
                  .join(" → ")}
              </span>
            ) : (
              <>
                <span className="text-room-accent">{text.attackNone}</span>{" "}
                {text.attackNoneDetail}
              </>
            )}
          </p>
        </div>
        <div className="rounded-xl border border-[var(--room-line)] px-4 py-3.5">
          <h4 className="text-base font-bold text-room-hi">{text.gateTitle}</h4>
          <p className="mt-1">
            {exposures.length > 0 ? (
              <>
                <span className="text-room-danger">{text.gateFails}</span>{" "}
                {text.gateExposed}{" "}
                {exposures
                  .map(({ node, port }) => `${text.nodes[node]} ${text.onPort} ${port}`)
                  .join(", ")}
                .
              </>
            ) : (
              <>
                <span className="text-room-accent">{text.gatePasses}</span>{" "}
                {changed ? text.gateSafeChange : text.gateNoChange}
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReachabilityDemo;
