import { useRef, useState, type ComponentType } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { useMotion } from "../../../context/MotionContext";
import BuiltCards from "./BuiltCards";
import FeatureArt from "./FeatureArt";
import MappingDemo from "./MappingDemo";
import ProductOverview from "./ProductOverview";
import ReachabilityDemo from "./ReachabilityDemo";
import TrafficDemo from "./TrafficDemo";
import { caseStudyText } from "../../../constants";
import type { FeatureId } from "../../../types";

const DEMOS: Record<FeatureId, ComponentType> = {
  reachability: ReachabilityDemo,
  traffic: TrafficDemo,
  mapping: MappingDemo,
};

const FEATURES = Object.keys(DEMOS) as FeatureId[];

interface NowaysCaseStudyProps {
  /** Called when the visitor asks for the contact form. */
  onContact: () => void;
}

/**
 * Stands in for the repository and live site that a proprietary product cannot
 * link to: three playable demos, each with what it took to build.
 */
const NowaysCaseStudy = ({ onContact }: NowaysCaseStudyProps) => {
  const { language } = useLanguage();
  const text = caseStudyText[language];
  const [feature, setFeature] = useState<FeatureId>("reachability");
  const reduced = useMotion().motion === "reduced";
  const demoRef = useRef<HTMLDivElement | null>(null);
  const Demo = DEMOS[feature];

  // The overview sits below the demo, which would otherwise change off screen.
  const openDemo = (next: FeatureId) => {
    setFeature(next);
    demoRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex flex-col gap-6 text-room-mid">
      <div>
        <p className="max-w-[65ch] text-[15px] leading-relaxed">{text.intro}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-3.5">
          {FEATURES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === feature}
              onClick={() => setFeature(option)}
              className="flex cursor-pointer flex-col rounded-2xl border border-[var(--room-line-strong)] bg-room-well px-4 py-3.5 text-left text-sm leading-snug transition-colors duration-[var(--dur-fast)] hover:border-room-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-room-accent aria-pressed:border-room-accent aria-pressed:bg-room-raised"
            >
              <FeatureArt feature={option} />
              <b className="text-base text-room-hi">{text.features[option].title}</b>
              {text.features[option].text}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={demoRef}
        className="scroll-mt-2 border-t border-[var(--room-line)] pt-6"
      >
        <Demo />
      </div>

      <BuiltCards feature={feature} />
      <ProductOverview current={feature} onOpen={openDemo} />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-room-accent/30 bg-room-accent/8 p-5">
        <div className="max-w-[62ch] text-[15px] leading-relaxed">
          <p className="text-room-hi">{text.closing}</p>
          <p className="mt-1 text-sm">{text.demoNote}</p>
        </div>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            onContact();
          }}
          className="flex h-11 items-center rounded-xl bg-room-accent px-4.5 text-sm font-semibold text-room-on-accent"
        >
          {text.contact}
        </a>
      </div>
    </div>
  );
};

export default NowaysCaseStudy;
