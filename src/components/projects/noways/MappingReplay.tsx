import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "../../../context/LanguageContext";
import { useMotion } from "../../../context/MotionContext";
import { cn } from "../../../utils";
import { NodeIcon } from "./NodeIcon";
import { caseStudyText } from "../../../constants";
import {
  APPLICATIONS,
  CLUES,
  SEARCHED_APPLICATIONS,
  retrievalOrder,
  type Resource,
} from "./mapping";

/** The stages that work on one resource; the stage after them is the map. */
export type ReplayStage = 1 | 2 | 3 | 4;

/** How long the candidates sit in search order before they are re-ranked. */
const RERANK_DELAY_MS = 600;
const TYPING_INTERVAL_MS = 30;
const CHARACTERS_PER_TICK = 2;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Reveals text a few characters at a time, or at once under reduced motion. */
const useTypedText = (fullText: string) => {
  const reduced = useMotion().motion === "reduced";
  const [length, setLength] = useState(0);

  useEffect(() => {
    setLength(0);
    if (reduced) return;
    const timer = window.setInterval(
      () => setLength((current) => current + CHARACTERS_PER_TICK),
      TYPING_INTERVAL_MS
    );
    const stop = window.setTimeout(
      () => window.clearInterval(timer),
      (fullText.length / CHARACTERS_PER_TICK + 2) * TYPING_INTERVAL_MS
    );
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(stop);
    };
  }, [fullText, reduced]);

  return reduced ? fullText : fullText.slice(0, length);
};

/** What the resource gives away about itself. Cited clues glow on the answer. */
const ResourceCard = ({
  resource,
  stage,
}: {
  resource: Resource;
  stage: ReplayStage;
}) => {
  const { language } = useLanguage();
  const text = caseStudyText[language].mapping;
  const evidence = text.resources[resource.id];
  const clueText = {
    name: resource.name,
    details: evidence.seen,
    surroundings: evidence.surroundings,
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="rounded-2xl border border-[var(--room-line-strong)] bg-room-surface p-3.5"
    >
      <NodeIcon kind={resource.icon} className="size-8 text-room-hi" />
      <dl className="mt-2.5 flex flex-col gap-1.5">
        {CLUES.map((clue, index) => {
          const cited = stage === 4 && resource.citedClues.includes(clue);
          return (
            <motion.div
              key={clue}
              initial={{ opacity: 0.15 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 + index * 0.35, duration: 0.3 }}
              className={cn(
                "rounded-lg border px-2.5 py-1.5 transition-colors duration-[var(--dur-slow)]",
                cited
                  ? "border-room-accent bg-room-accent/10"
                  : "border-[var(--room-line)]"
              )}
            >
              <dt className="text-xs">{text.clues[clue]}</dt>
              <dd
                className={cn(
                  "text-sm leading-snug break-words text-room-hi",
                  clue === "name" && "font-mono text-[13px]"
                )}
              >
                {clueText[clue]}
              </dd>
            </motion.div>
          );
        })}
      </dl>
    </motion.div>
  );
};

/** Eight apps; the searches sweep across and only what they found stays lit. */
const SearchTiles = ({
  resource,
  searching,
}: {
  resource: Resource;
  searching: boolean;
}) => {
  const { language } = useLanguage();
  const reduced = useMotion().motion === "reduced";
  const text = caseStudyText[language].mapping;

  return (
    <div className="relative overflow-hidden">
      {searching && !reduced && (
        <motion.div
          aria-hidden
          initial={{ left: "-30%" }}
          animate={{ left: "110%" }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 z-10 w-1/4 bg-linear-to-r from-transparent via-room-accent/35 to-transparent"
        />
      )}
      <ul className="grid grid-cols-2 gap-2">
        {SEARCHED_APPLICATIONS.map((application, index) => {
          const match = resource.candidates.find(
            (candidate) => APPLICATIONS[candidate.application] === application
          );
          const found = searching && match;
          return (
            <motion.li
              key={application}
              initial={false}
              animate={{ opacity: searching && !match ? 0.25 : 1 }}
              // Tiles settle as the sweep reaches their column.
              transition={{ delay: searching ? 0.3 + (index % 2) * 0.3 : 0 }}
              className={cn(
                "flex min-h-14 flex-col justify-center rounded-[10px] border bg-room-ground px-2.5 py-1.5 text-sm leading-tight font-semibold text-room-hi transition-colors duration-[var(--dur-slow)]",
                found ? "border-room-accent" : "border-[var(--room-line)]"
              )}
            >
              {text.applications[application]}
              <span className="mt-0.5 min-h-4 text-xs font-normal text-room-accent">
                {found &&
                  match.foundBy.map((search) => text.searches[search]).join(" + ")}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
};

/** The three finalists, shuffled from search order into score order. */
const RankedCandidates = ({ resource }: { resource: Resource }) => {
  const { language } = useLanguage();
  const reduced = useMotion().motion === "reduced";
  const text = caseStudyText[language].mapping;
  const [ranked, setRanked] = useState(reduced);

  useEffect(() => {
    const timer = window.setTimeout(() => setRanked(true), RERANK_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const order = ranked ? resource.candidates : retrievalOrder(resource);

  return (
    <ol className="flex flex-col gap-2.5">
      {order.map(({ application, score }, rank) => {
        const best = ranked && rank === 0;
        return (
          <motion.li
            key={application}
            layout="position"
            transition={{ duration: 0.5, ease: EASE }}
            className={cn(
              "rounded-[10px] border bg-room-ground px-3 py-2.5 text-sm font-semibold text-room-hi transition-colors duration-[var(--dur)]",
              best ? "border-room-accent" : "border-[var(--room-line-strong)]"
            )}
          >
            <span className="flex justify-between">
              <span>{text.applications[APPLICATIONS[application]]}</span>
              <span className={cn(!ranked && "opacity-0")}>{score}%</span>
            </span>
            <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[var(--room-line)]">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: ranked ? score / 100 : 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className={cn(
                  "block h-full origin-left",
                  best ? "bg-room-accent" : "bg-room-low"
                )}
              />
            </span>
          </motion.li>
        );
      })}
    </ol>
  );
};

/** The model's structured answer, typed out. */
const ModelAnswer = ({ resource }: { resource: Resource }) => {
  const { language } = useLanguage();
  const text = caseStudyText[language].mapping;
  const { application, score } = resource.candidates[0];
  const answer = [
    `${text.answer.app}: "${text.applications[APPLICATIONS[application]]}"`,
    `${text.answer.confidence}: ${score}`,
    `${text.answer.reason}: "${text.resources[resource.id].why.replace(/"/g, "'")}"`,
  ].join("\n");
  const typed = useTypedText(answer);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="min-h-44 rounded-2xl border border-room-accent/45 bg-room-ground p-4"
    >
      <p className="text-xs">{text.modelName}</p>
      {/* Read out once, whole, rather than letter by letter. */}
      <p className="sr-only">{answer}</p>
      <p
        aria-hidden
        className="mt-2 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-room-hi"
      >
        {typed}
        <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-room-accent align-text-bottom" />
      </p>
    </motion.div>
  );
};

const MappingReplay = ({
  resource,
  stage,
}: {
  resource: Resource;
  stage: ReplayStage;
}) => (
  <div className="grid min-h-[720px] content-start gap-4 p-3 sm:min-h-[530px] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] sm:content-center sm:items-center sm:p-4.5">
    <ResourceCard key={resource.id} resource={resource} stage={stage} />
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        // Reading and searching share their tiles, and the answer joins the
        // ranking it came from, so only the move between the two fades.
        key={`${resource.id}-${stage <= 2 ? "search" : "ranking"}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {stage <= 2 && <SearchTiles resource={resource} searching={stage === 2} />}
        {stage >= 3 && (
          <div className="flex flex-col gap-4">
            <RankedCandidates resource={resource} />
            {stage === 4 && <ModelAnswer resource={resource} />}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  </div>
);

export default MappingReplay;
