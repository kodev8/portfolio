import { useId } from "react";
import {
  Box,
  ChevronRight,
  ClipboardCheck,
  Database,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { BUILT_FOR } from "./built";
import { caseStudyText } from "../../../constants";
import type { FeatureId } from "../../../types";

const FEATURES = Object.keys(BUILT_FOR) as FeatureId[];

const Arrow = () => (
  <ChevronRight
    aria-hidden
    className="size-5 rotate-90 place-self-center text-room-low lg:rotate-0"
  />
);

const Block = ({
  Icon,
  title,
  text,
}: {
  Icon: LucideIcon;
  title: string;
  text: string;
}) => (
  <div className="flex flex-col justify-center rounded-xl border border-[var(--room-line)] bg-room-surface px-4 py-3.5">
    <Icon className="size-5 text-room-low" aria-hidden />
    <h4 className="mt-2 text-base leading-snug font-bold text-room-hi">{title}</h4>
    <p className="mt-0.5 text-sm leading-snug">{text}</p>
  </div>
);

/** The whole product on one line, with the demos in their place along it. */
const ProductOverview = ({
  current,
  onOpen,
}: {
  current: FeatureId;
  onOpen: (feature: FeatureId) => void;
}) => {
  const { language } = useLanguage();
  const text = caseStudyText[language];
  const titleId = useId();

  return (
    <section aria-labelledby={titleId}>
      <h3 id={titleId} className="text-xl font-bold tracking-[-0.02em] text-room-hi">
        {text.overview.title}
      </h3>
      <div className="mt-3.5 grid gap-2 rounded-2xl border border-[var(--room-line)] bg-room-well p-3.5 lg:grid-cols-[minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1.25fr)_20px_minmax(0,1fr)]">
        <Block Icon={Database} {...text.built.inventory} />
        <Arrow />
        <Block Icon={Box} {...text.overview.twin} />
        <Arrow />
        <div className="flex flex-col gap-2">
          {FEATURES.map((feature) => (
            <button
              key={feature}
              type="button"
              aria-pressed={feature === current}
              onClick={() => onOpen(feature)}
              className="min-h-11 flex-1 cursor-pointer rounded-xl border border-[var(--room-line-strong)] bg-room-surface px-3.5 py-2.5 text-left text-sm leading-snug font-semibold text-room-hi transition-colors duration-[var(--dur-fast)] hover:border-room-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-room-accent aria-pressed:border-room-accent aria-pressed:bg-room-accent/12"
            >
              {text.features[feature].text}
            </button>
          ))}
        </div>
        <Arrow />
        <Block Icon={ClipboardCheck} {...text.built.findings} />
      </div>
    </section>
  );
};

export default ProductOverview;
