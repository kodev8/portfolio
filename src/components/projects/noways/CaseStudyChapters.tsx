import type { Language } from "../../../types";
import { cn } from "../../../utils";
import { ALL_BUILT } from "./built";
import { caseStudyText } from "../../../constants";

/**
 * The case study in words alone, for the desktop's project window: its windows
 * are too small to play the demos in.
 */
const CaseStudyChapters = ({
  language,
  className,
}: {
  language: Language;
  className?: string;
}) => (
  <div className={cn("grid gap-x-7 gap-y-8", className)}>
    {ALL_BUILT.map((id) => {
      const { title, text } = caseStudyText[language].built[id];
      return (
        <section key={id}>
          <h3 className="text-[1.25em] leading-snug font-bold tracking-[-0.015em] text-room-hi">
            {title}
          </h3>
          <p className="mt-2 leading-relaxed">{text}</p>
        </section>
      );
    })}
  </div>
);

export default CaseStudyChapters;
