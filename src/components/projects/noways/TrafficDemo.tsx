import { useState, type CSSProperties } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { useMotion } from "../../../context/MotionContext";
import { cn } from "../../../utils";
import { IconShape, type IconKind } from "./NodeIcon";
import { caseStudyText } from "../../../constants";
import { useStagedPlayback } from "./useStagedPlayback";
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
  ADDRESSES,
  CONVERSATIONS,
  identifyParty,
  isOutside,
  lineStatus,
  type BoundaryRules,
  type LineStatus,
  type PartyKey,
  type PipelineStage,
  type TrafficNode,
} from "./traffic";

const STAGES: PipelineStage[] = [1, 2, 3, 4];
const LAST_STAGE: PipelineStage = 4;
// Opening the demo plays the four stages through once.
const STAGE_DURATIONS = [2200, 2200, 2200];

type Layout = Record<TrafficNode, [x: number, y: number]>;

const WIDE: Layout = {
  webServer: [0.15, 0.27],
  database: [0.15, 0.7],
  analyticsJob: [0.42, 0.7],
  nat: [0.52, 0.27],
  payment: [0.84, 0.15],
  partner: [0.84, 0.46],
  cdn: [0.84, 0.77],
};

const NARROW: Layout = {
  webServer: [0.24, 0.19],
  database: [0.76, 0.19],
  analyticsJob: [0.76, 0.42],
  nat: [0.5, 0.6],
  payment: [0.17, 0.83],
  partner: [0.5, 0.83],
  cdn: [0.83, 0.83],
};

const NODES = Object.keys(WIDE) as TrafficNode[];

const INSIDE_ICONS: Partial<Record<TrafficNode, IconKind>> = {
  webServer: "machine",
  database: "database",
  analyticsJob: "job",
  nat: "nat",
};

const PARTY_ICONS: Record<PartyKey, IconKind> = {
  payWell: "payment",
  unknown: "unknown",
  parcelway: "truck",
  sharedCdn: "cloud",
  wrongPublisher: "publisher",
};

const LINE_COLORS: Record<LineStatus, string> = {
  neutral: COLORS.muted,
  muted: COLORS.muted,
  good: COLORS.good,
  bad: COLORS.bad,
};

// Lines sharing the web server to NAT stretch sit side by side.
const LANES: Partial<Record<TrafficNode, number>> = { payment: -5, cdn: 5 };

interface TrafficLine {
  key: string;
  nodes: TrafficNode[];
  /** Pixels to one side of the straight line, so parallel lines stay apart. */
  offset: number;
  color: string;
  thickness: number;
  dashed: boolean;
  opacity: number;
}

/** Stage 1 draws a line per log record, later stages one per conversation. */
const linesFor = (
  stage: PipelineStage,
  selected: TrafficNode,
  rules: BoundaryRules
): TrafficLine[] => {
  if (stage === 1) {
    return CONVERSATIONS.flatMap(({ id, records }) =>
      records.map(({ from, to, duplicate }, index) => ({
        key: `${id}-record-${index}`,
        nodes: [from, to],
        offset: records.length === 3 && !duplicate ? -9 : 0,
        color: duplicate ? COLORS.bad : COLORS.muted,
        thickness: 2,
        dashed: Boolean(duplicate),
        opacity: 0.75,
      }))
    );
  }
  return CONVERSATIONS.map(({ id, path }) => {
    const status = lineStatus(id, stage, rules);
    return {
      key: id,
      nodes: path,
      offset: LANES[id] ?? 0,
      color: LINE_COLORS[status],
      thickness: id === selected ? 5 : 2.5,
      dashed: status === "bad",
      opacity: id === selected ? 1 : 0.6,
    };
  });
};

const shiftSideways = (points: Point[], offset: number): Point[] => {
  const first = points[0];
  const last = points[points.length - 1];
  const length = Math.hypot(last.x - first.x, last.y - first.y) || 1;
  const shiftX = (-(last.y - first.y) / length) * offset;
  const shiftY = ((last.x - first.x) / length) * offset;
  return points.map(({ x, y }) => ({ x: x + shiftX, y: y + shiftY }));
};

const TrafficMap = ({
  stage,
  selected,
  rules,
}: {
  stage: PipelineStage;
  selected: TrafficNode;
  rules: BoundaryRules;
}) => {
  const { language } = useLanguage();
  const { motion } = useMotion();
  const { ref, size } = useElementSize<SVGSVGElement>();
  const text = caseStudyText[language].traffic;

  const { width, height } = size;
  const narrow = width < NARROW_MAP;
  const layout = narrow ? NARROW : WIDE;
  const place = (node: TrafficNode): Point => ({
    x: layout[node][0] * width,
    y: layout[node][1] * height,
  });
  const cloud = narrow
    ? { left: 0.03, top: 0.02, right: 0.97, bottom: 0.62 }
    : { left: 0.03, top: 0.06, right: 0.58, bottom: 0.93 };

  const describe = (node: TrafficNode) => {
    if (isOutside(node)) {
      if (stage < LAST_STAGE) return null;
      const party = identifyParty(node, rules);
      return {
        icon: PARTY_ICONS[party.key],
        name: text.parties[party.key].name,
        detail: text.statuses[party.status],
        color: LINE_COLORS[lineStatus(node, stage, rules)],
        dashed: lineStatus(node, stage, rules) === "bad",
      };
    }
    if (stage < 3) return null;
    return {
      icon: INSIDE_ICONS[node] ?? "dot",
      name: text.nodes[node],
      detail: text.apps[node],
      color: COLORS.high,
      dashed: false,
    };
  };

  const labelFor = (
    node: TrafficNode,
    { x, y }: Point,
    half: number,
    lines: number
  ) => {
    if (node === "nat") {
      return narrow
        ? { x: x - half - 8, y: y + 5, anchor: "end" as const }
        : { x, y: y - half - 9, anchor: "middle" as const };
    }
    const above = node === "webServer" || (narrow && node === "database");
    const labelY = above ? y - half - (lines === 2 ? 25 : 9) : y + half + 18;
    return { x, y: labelY, anchor: "middle" as const };
  };

  return (
    <svg
      ref={ref}
      role="img"
      aria-label={`${text.mapLabel}. ${text.stages[stage - 1].title}. ${text.stages[stage - 1].text}`}
      className="block h-[480px] w-full"
    >
      {width > 0 && (
        <>
          <rect
            x={cloud.left * width}
            y={cloud.top * height}
            width={(cloud.right - cloud.left) * width}
            height={(cloud.bottom - cloud.top) * height}
            rx="16"
            fill={COLORS.zone}
            stroke="var(--room-line-strong)"
          />
          {!narrow && (
            <>
              <MapLabel
                x={cloud.left * width + 14}
                y={cloud.bottom * height - 14}
                anchor="start"
                color={COLORS.muted}
              >
                {text.cloud}
              </MapLabel>
              <MapLabel
                x={WIDE.partner[0] * width}
                y={cloud.bottom * height + 14}
                color={COLORS.muted}
              >
                {text.outside}
              </MapLabel>
            </>
          )}

          {linesFor(stage, selected, rules).map((line, index) => {
            const path = toPath(shiftSideways(line.nodes.map(place), line.offset));
            return (
              <g key={line.key}>
                <path
                  d={path}
                  fill="none"
                  stroke={line.color}
                  strokeWidth={line.thickness}
                  strokeLinejoin="round"
                  strokeDasharray={line.dashed ? "6 6" : undefined}
                  opacity={line.opacity}
                />
                {motion !== "reduced" && (
                  <TravellingDot
                    key={path}
                    path={path}
                    seconds={1.4 + line.nodes.length * 0.5}
                    delay={index * 0.37}
                  />
                )}
              </g>
            );
          })}

          {NODES.map((node) => {
            const point = place(node);
            const known = describe(node);
            const half = node === "nat" ? 19 : 27;
            const color = known?.color ?? COLORS.quiet;
            const label = labelFor(node, point, half, known?.detail ? 2 : 1);
            return (
              <g key={node}>
                <rect
                  x={point.x - half}
                  y={point.y - half}
                  width={half * 2}
                  height={half * 2}
                  rx="12"
                  fill={COLORS.ground}
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray={known?.dashed ? "5 4" : undefined}
                />
                <g
                  transform={`translate(${point.x} ${point.y}) scale(${known && node !== "nat" ? 1.25 : 1})`}
                  stroke={color}
                >
                  <IconShape kind={known?.icon ?? "dot"} />
                </g>
                <MapLabel {...label} mono={!known}>
                  {known?.name ?? ADDRESSES[node]}
                </MapLabel>
                {known?.detail && (
                  <MapLabel
                    x={label.x}
                    y={label.y + 17}
                    color={isOutside(node) ? color : COLORS.muted}
                  >
                    {known.detail}
                  </MapLabel>
                )}
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
};

const TrafficDemo = () => {
  const { language } = useLanguage();
  const text = caseStudyText[language].traffic;

  const playback = useStagedPlayback(STAGE_DURATIONS);
  const stage = playback.stage as PipelineStage;
  const [selected, setSelected] = useState<TrafficNode>("partner");
  const [rules, setRules] = useState<BoundaryRules>({
    partnerDeclared: false,
    ignoreSharedCdn: true,
  });

  const changeRule = (change: Partial<BoundaryRules>, about: TrafficNode) => {
    setRules({ ...rules, ...change });
    setSelected(about);
    playback.goTo(LAST_STAGE);
  };

  const nameOf = (node: TrafficNode) => {
    if (isOutside(node)) {
      return stage === LAST_STAGE
        ? text.parties[identifyParty(node, rules).key].name
        : ADDRESSES[node];
    }
    return (stage >= 3 && text.nodes[node]) || ADDRESSES[node];
  };

  const summary =
    stage === LAST_STAGE
      ? [
          rules.partnerDeclared ? text.noneUnknown : text.oneUnknown,
          rules.ignoreSharedCdn ? "" : text.oneWrong,
        ].join(" ")
      : "";

  const conversation = CONVERSATIONS.find(({ id }) => id === selected)!;
  const steps = conversation.steps
    .filter((step) => step.stage <= stage)
    .map(({ key }) => ({ passed: true, ...text.steps[key] }));
  if (stage === LAST_STAGE && isOutside(selected)) {
    const party = text.parties[identifyParty(selected, rules).key];
    steps.push({
      passed: lineStatus(selected, stage, rules) !== "bad",
      title: party.title,
      text: party.text,
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <DemoHeading title={text.title} lead={text.lead} stats={text.stats} />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STAGES.map((option) => (
          <ChoiceButton
            key={option}
            pressed={option === stage}
            onClick={() => playback.goTo(option)}
            className={cn(option < stage && "border-room-accent/45 text-room-accent")}
          >
            {text.stages[option - 1].title}
          </ChoiceButton>
        ))}
      </div>

      <DemoFrame
        map={<TrafficMap stage={stage} selected={selected} rules={rules} />}
        side={
          <>
            <div>
              <h4 className="text-base font-bold text-room-hi">
                {text.stages[stage - 1].title}
              </h4>
              <p aria-live="polite" className="mt-1 text-sm">
                {text.stages[stage - 1].text} {summary}
              </p>
            </div>

            {stage === 1 ? (
              <div className="font-mono text-[13px] leading-[23px] whitespace-nowrap">
                {CONVERSATIONS.flatMap(({ id, records }) =>
                  records.map(({ from, to, duplicate }, index) => (
                    <code
                      key={`${id}-${index}`}
                      className={cn("block", duplicate && "text-room-danger")}
                    >
                      {ADDRESSES[from]} → {ADDRESSES[to]}
                    </code>
                  ))
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                {CONVERSATIONS.map(({ id, path }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={id === selected}
                    onClick={() => {
                      playback.pause();
                      setSelected(id);
                    }}
                    style={
                      {
                        "--line-color": LINE_COLORS[lineStatus(id, stage, rules)],
                      } as CSSProperties
                    }
                    className="flex min-h-11 cursor-pointer flex-col justify-center rounded-[10px] border border-transparent px-2.5 py-1.5 text-left text-sm leading-snug text-[var(--line-color)] hover:border-[var(--room-line-strong)] focus-visible:border-room-accent focus-visible:outline-none aria-pressed:border-[var(--line-color)]"
                  >
                    <b className="font-semibold text-room-hi">
                      {nameOf(path[0])} → {nameOf(id)}
                    </b>
                    {stage === LAST_STAGE && isOutside(id) && (
                      <span>{text.statuses[identifyParty(id, rules).status]}</span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {stage > 1 && <StepList steps={steps} />}
          </>
        }
      />

      <div className="grid gap-2.5 sm:grid-cols-2">
        <SettingSwitch
          checked={rules.partnerDeclared}
          onChange={(partnerDeclared) => changeRule({ partnerDeclared }, "partner")}
        >
          {text.declarePartner}
        </SettingSwitch>
        <SettingSwitch
          checked={rules.ignoreSharedCdn}
          onChange={(ignoreSharedCdn) => changeRule({ ignoreSharedCdn }, "cdn")}
        >
          {text.ignoreCdn}
        </SettingSwitch>
      </div>
    </div>
  );
};

export default TrafficDemo;
