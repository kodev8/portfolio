import { BrickWall } from "lucide-react";
import { Popover } from "radix-ui";
import { caseStudyText } from "../../../constants";
import { useLanguage } from "../../../context/LanguageContext";
import { cn } from "../../../utils";
import { SettingSwitch, type Point } from "./diagram";
import {
  firewallRules,
  type FirewallRule,
  type GuardedNode,
  type NetworkConfig,
} from "./reachability";

export type FirewallState = "idle" | "passing" | "blocking";

const STATE_CLASSES: Record<FirewallState, string> = {
  idle: "border-room-low bg-room-raised text-room-hi",
  passing: "border-room-accent bg-room-accent text-room-on-accent",
  blocking: "border-room-danger bg-room-danger text-[#2a0805]",
};

/** The setting that opens a firewall up, for those a visitor may change. */
const SWITCHES: Partial<Record<GuardedNode, keyof NetworkConfig>> = {
  webServer: "sshOpen",
  database: "databaseFirewallOpen",
};

/**
 * The firewall standing in front of a machine, on the map. HTML laid over
 * the drawing rather than part of it, so it is a real button.
 */
const FirewallNotch = ({
  node,
  point,
  state,
  config,
  onToggle,
}: {
  node: GuardedNode;
  point: Point;
  state: FirewallState;
  config: NetworkConfig;
  onToggle: (setting: keyof NetworkConfig, open: boolean) => void;
}) => {
  const { language } = useLanguage();
  const text = caseStudyText[language].reachability;
  const title = text.firewall.titles[node];
  const setting = SWITCHES[node];
  const nameOf = (source: FirewallRule["source"]) => {
    if (source === "anyone") return text.firewall.anyone;
    if (source === "shopNetwork") return text.firewall.shopNetwork;
    return text.nodes[source];
  };

  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={`${title}: ${text.firewall.rules}`}
        title={`${title}: ${text.firewall.rules}`}
        style={{ left: point.x, top: point.y }}
        // The drawn notch is 22px; the pseudo-element brings the target to 44.
        className={cn(
          "absolute flex size-[22px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md border-2 transition-[background-color,border-color,filter] duration-[var(--dur-fast)] before:absolute before:-inset-[13px] hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-room-accent",
          STATE_CLASSES[state]
        )}
      >
        <BrickWall aria-hidden className="size-3" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          data-case-study
          aria-label={title}
          side="top"
          sideOffset={10}
          collisionPadding={12}
          className="z-[130] w-72 max-w-[calc(100vw-24px)] rounded-2xl border border-[var(--room-line-strong)] bg-room-raised p-4 text-sm text-room-mid shadow-xl"
        >
          <h4 className="flex items-center gap-2 text-base font-bold text-room-hi">
            <BrickWall aria-hidden className="size-4.5" />
            {title}
          </h4>
          <p className="mt-0.5">{text.firewall.ingress}</p>
          <ul className="mt-2.5 mb-3 flex flex-col">
            {firewallRules(node, config).map(({ source, port, allowed }) => (
              <li
                key={`${source}-${port}`}
                className="flex items-baseline justify-between gap-3 border-t border-[var(--room-line)] py-2"
              >
                <span>
                  {port === null ? (
                    text.firewall.anythingElse
                  ) : (
                    <>
                      <b className="font-semibold text-room-hi">{nameOf(source)}</b>{" "}
                      <span className="font-mono text-[13px]">:{port}</span>
                    </>
                  )}
                </span>
                <span
                  className={cn(
                    "shrink-0 font-semibold",
                    allowed ? "text-room-accent" : "text-room-danger"
                  )}
                >
                  {allowed ? text.firewall.allowed : text.firewall.blocked}
                </span>
              </li>
            ))}
          </ul>
          {setting && (
            <SettingSwitch
              checked={config[setting]}
              onChange={(open) => onToggle(setting, open)}
            >
              {text.settings[setting]}
            </SettingSwitch>
          )}
          <Popover.Arrow className="fill-[var(--room-line-strong)]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default FirewallNotch;
