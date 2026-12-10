import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../../../utils";

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

/** Below this a map stacks top to bottom instead of left to right. */
export const NARROW_MAP = 520;

export const COLORS = {
  ground: "var(--color-room-well)",
  zone: "#17142b",
  line: "#4b4670",
  high: "var(--color-room-hi)",
  muted: "var(--color-room-mid)",
  quiet: "var(--color-room-low)",
  good: "var(--color-room-accent)",
  bad: "var(--color-room-danger)",
  review: "var(--color-room-warning)",
};

/**
 * Diagrams are laid out in real pixels rather than scaled through a viewBox,
 * which would shrink their labels to nothing on a phone.
 */
export const useElementSize = <ElementType extends Element>() => {
  const ref = useRef<ElementType | null>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () =>
      setSize({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, size };
};

export const toPath = (points: Point[]) =>
  `M${points.map(({ x, y }) => `${x} ${y}`).join("L")}`;

/** Text with a halo in the ground colour, so a line behind it stays legible. */
export const MapLabel = ({
  x,
  y,
  anchor = "middle",
  color = COLORS.high,
  mono = false,
  children,
}: Point & {
  anchor?: "start" | "middle" | "end";
  color?: string;
  mono?: boolean;
  children: ReactNode;
}) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fill={color}
    stroke={COLORS.ground}
    strokeWidth="4"
    paintOrder="stroke"
    className={cn("text-[13px]", mono && "font-mono")}
  >
    {children}
  </text>
);

/** A dot that keeps travelling along a line. Left out under reduced motion. */
export const TravellingDot = ({
  path,
  seconds,
  delay = 0,
  radius = 4,
}: {
  path: string;
  seconds: number;
  delay?: number;
  radius?: number;
}) => (
  <circle r={radius} fill="#fff" opacity="0.85">
    <animateMotion
      dur={`${seconds}s`}
      begin={`${-delay}s`}
      repeatCount="indefinite"
      path={path}
    />
  </circle>
);

/** Map on the left, explanation on the right; stacked on a phone. */
export const DemoFrame = ({ map, side }: { map: ReactNode; side: ReactNode }) => (
  <div className="grid overflow-hidden rounded-2xl border border-[var(--room-line)] bg-room-well lg:grid-cols-[minmax(0,1fr)_300px]">
    <div className="min-w-0">{map}</div>
    <div className="flex min-w-0 flex-col gap-3.5 border-t border-[var(--room-line)] bg-room-raised p-4 lg:border-t-0 lg:border-l">
      {side}
    </div>
  </div>
);

export const DemoHeading = ({
  title,
  lead,
  stats = [],
}: {
  title: string;
  lead: string;
  stats?: { value: string; label: string }[];
}) => (
  <div>
    <h3 className="text-xl font-bold tracking-[-0.02em] text-room-hi">{title}</h3>
    <p className="mt-1.5 max-w-[65ch] text-[15px] leading-relaxed">{lead}</p>
    {stats.length > 0 && (
      <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
        {stats.map(({ value, label }) => (
          <li key={label} className="flex flex-wrap items-baseline gap-x-2 text-sm">
            <b className="text-xl whitespace-nowrap text-room-accent">{value}</b>
            {label}
          </li>
        ))}
      </ul>
    )}
  </div>
);

export const ChoiceButton = ({
  pressed,
  onClick,
  className,
  children,
}: {
  pressed?: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={pressed}
    onClick={onClick}
    className={cn(
      "min-h-11 cursor-pointer rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors duration-[var(--dur-fast)]",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-room-accent",
      pressed
        ? "border-room-accent bg-room-accent text-room-on-accent"
        : "border-[var(--room-line-strong)] text-room-hi hover:border-room-accent",
      className
    )}
  >
    {children}
  </button>
);

export const SettingSwitch = ({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) => (
  <label
    className={cn(
      "flex min-h-11 cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm leading-snug",
      checked ? "border-room-accent/50 text-room-hi" : "border-[var(--room-line)]"
    )}
  >
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      className="size-4.5 shrink-0 accent-room-accent scheme-dark"
    />
    {children}
  </label>
);

export interface CheckedStep {
  passed: boolean;
  title: string;
  text: string;
}

export const StepList = ({ steps }: { steps: CheckedStep[] }) => (
  <ol className="flex flex-col gap-2.5 text-sm leading-snug">
    {steps.map(({ passed, title, text }) => (
      <li key={title} className="grid grid-cols-[20px_1fr] gap-2">
        <span aria-hidden className={passed ? "text-room-accent" : "text-room-danger"}>
          {passed ? "✓" : "✕"}
        </span>
        <span>
          <b className="block text-room-hi">{title}</b>
          {text}
        </span>
      </li>
    ))}
  </ol>
);
