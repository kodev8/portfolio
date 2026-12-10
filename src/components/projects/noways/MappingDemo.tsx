import { useId, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useLanguage } from "../../../context/LanguageContext";
import { useMotion } from "../../../context/MotionContext";
import { cn } from "../../../utils";
import MappingReplay, { type ReplayStage } from "./MappingReplay";
import { NodeIcon } from "./NodeIcon";
import { caseStudyText } from "../../../constants";
import { useStagedPlayback } from "./useStagedPlayback";
import {
  COLORS,
  ChoiceButton,
  DemoFrame,
  DemoHeading,
  useElementSize,
} from "./diagram";
import {
  APPLICATIONS,
  POLICIES,
  RESOURCES,
  linkStatus,
  type Decision,
  type LinkStatus,
  type Resource,
  type ResourceId,
} from "./mapping";

/** Height of one resource row, gap included. The links are drawn from it. */
const ROW_HEIGHT = 60;
const MAP_HEIGHT = RESOURCES.length * ROW_HEIGHT;
const APPLICATION_HEIGHT = MAP_HEIGHT / APPLICATIONS.length;

/** Every resource and the app it was matched to. */
const LinkMap = ({
  selectedId,
  statusOf,
  onPick,
}: {
  selectedId: ResourceId;
  statusOf: (resource: Resource) => LinkStatus;
  onPick: (id: ResourceId) => void;
}) => {
  const { language } = useLanguage();
  const text = caseStudyText[language].mapping;
  const { ref, size } = useElementSize<SVGSVGElement>();
  const clipId = useId();

  return (
    <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(36px,0.7fr)_minmax(0,1fr)]">
      <h4 className="h-8 text-sm font-bold text-room-hi">{text.resourceColumn}</h4>
      <span />
      <h4 className="h-8 text-sm font-bold text-room-hi">{text.applicationColumn}</h4>

      <div>
        {RESOURCES.map(({ id, name, icon }) => (
          <div key={id} className="flex items-center" style={{ height: ROW_HEIGHT }}>
            <button
              type="button"
              aria-pressed={id === selectedId}
              onClick={() => onPick(id)}
              className="flex h-13 w-full cursor-pointer items-center rounded-[10px] border border-[var(--room-line-strong)] bg-room-surface px-2 text-left font-mono text-[13px] leading-tight text-room-hi hover:border-room-accent focus-visible:border-room-accent focus-visible:outline-none aria-pressed:border-room-accent aria-pressed:bg-room-raised sm:px-2.5"
            >
              <NodeIcon
                kind={icon}
                className="mr-1.5 size-4 shrink-0 sm:mr-2.5 sm:size-5"
              />
              <span className="min-w-0 break-words">{name}</span>
            </button>
          </div>
        ))}
      </div>

      <svg
        ref={ref}
        role="img"
        aria-label={text.mapLabel}
        className="block w-full"
        style={{ height: MAP_HEIGHT }}
      >
        {/* Uncovers the selected link left to right, so it draws itself
                    across. Dashes rule out animating the stroke instead. */}
        <clipPath id={clipId}>
          <motion.rect
            key={selectedId}
            y="0"
            height={MAP_HEIGHT}
            initial={{ width: 0 }}
            animate={{ width: size.width }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
          />
        </clipPath>
        {RESOURCES.map((resource, row) => {
          const status = statusOf(resource);
          if (status === "rejected") return null;
          const fromY = (row + 0.5) * ROW_HEIGHT;
          const toY = (resource.candidates[0].application + 0.5) * APPLICATION_HEIGHT;
          const { width } = size;
          const isSelected = resource.id === selectedId;
          return (
            <path
              key={resource.id}
              d={`M0 ${fromY}C${width * 0.55} ${fromY} ${width * 0.45} ${toY} ${width} ${toY}`}
              fill="none"
              stroke={STATUS_COLORS[status]}
              strokeWidth={isSelected ? 4 : 2}
              opacity={isSelected ? 1 : 0.6}
              strokeDasharray={status === "review" ? "6 6" : undefined}
              clipPath={isSelected ? `url(#${clipId})` : undefined}
            />
          );
        })}
      </svg>

      <div>
        {APPLICATIONS.map((application) => (
          <div
            key={application}
            className="flex items-center"
            style={{ height: APPLICATION_HEIGHT }}
          >
            <div className="flex h-13 w-full items-center rounded-[10px] border border-[var(--room-line-strong)] bg-room-ground px-2 text-sm leading-tight font-semibold text-room-hi sm:px-2.5">
              {text.applications[application]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/** Read, search, re-rank, decide. The map of every link stays at the end. */
const STAGE_DURATIONS = [1600, 1700, 1900, 3400];

const STATUS_COLORS: Record<LinkStatus, string> = {
  automatic: COLORS.good,
  approved: COLORS.good,
  review: COLORS.review,
  rejected: COLORS.bad,
};

const MappingDemo = () => {
  const { language } = useLanguage();
  const reduced = useMotion().motion === "reduced";
  const text = caseStudyText[language].mapping;
  const playback = useStagedPlayback(STAGE_DURATIONS);
  const [policy, setPolicy] = useState(POLICIES[1]);
  const [selectedId, setSelectedId] = useState<ResourceId>("legacy");
  const [decisions, setDecisions] = useState<Partial<Record<ResourceId, Decision>>>({});

  const statusOf = ({ id, candidates }: Resource) =>
    linkStatus(candidates[0].score, policy.threshold, decisions[id]);

  const selected = RESOURCES.find(({ id }) => id === selectedId)!;
  const selectedStatus = statusOf(selected);
  const waiting = RESOURCES.filter((resource) => statusOf(resource) === "review");
  const replaying = playback.stage < playback.lastStage;
  const stageText = text.stages[playback.stage - 1];

  const decide = (decision: Decision) =>
    setDecisions({ ...decisions, [selectedId]: decision });

  const pick = (id: ResourceId) => {
    setSelectedId(id);
    playback.replay();
  };

  return (
    // Motion animates inline styles, out of reach of the CSS motion override.
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      <div className="flex flex-col gap-4">
        <DemoHeading title={text.title} lead={text.lead} stats={text.stats} />

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
          {text.stages.map(({ title }, index) => (
            <ChoiceButton
              key={title}
              pressed={index + 1 === playback.stage}
              onClick={() => playback.goTo(index + 1)}
              className={cn(
                index + 1 < playback.stage && "border-room-accent/45 text-room-accent"
              )}
            >
              {title}
            </ChoiceButton>
          ))}
          <button
            type="button"
            onClick={playback.replay}
            className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold text-room-hi hover:text-room-accent focus-visible:outline-2 focus-visible:outline-room-accent"
          >
            <span aria-hidden>↻</span>
            {text.replay}
          </button>
        </div>

        <DemoFrame
          map={
            replaying ? (
              <MappingReplay
                resource={selected}
                stage={playback.stage as ReplayStage}
              />
            ) : (
              <div className="p-3 sm:min-h-[530px] sm:p-4.5">
                <LinkMap selectedId={selectedId} statusOf={statusOf} onPick={pick} />

                <p aria-live="polite" className="mt-3 text-sm">
                  {policy.id === "audit"
                    ? text.policyAudit
                    : text.policyThreshold[policy.id]}{" "}
                  {waiting.length === 0 && text.nothingWaiting}
                </p>
                {waiting.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-room-warning/60 px-3 py-2">
                    <span className="text-sm font-semibold text-room-warning">
                      {text.tray}
                    </span>
                    <AnimatePresence>
                      {waiting.map(({ id, name }) => (
                        <motion.button
                          key={id}
                          type="button"
                          aria-label={`${text.review} ${name}`}
                          initial={{ opacity: 0, y: -24 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: id === selectedId ? 0.9 : 0,
                          }}
                          onClick={() => setSelectedId(id)}
                          className="min-h-11 cursor-pointer rounded-[10px] border border-[var(--room-line-strong)] bg-room-surface px-2.5 font-mono text-[13px] text-room-hi hover:border-room-warning focus-visible:border-room-warning focus-visible:outline-none"
                        >
                          {name}
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            )
          }
          side={
            replaying ? (
              <div aria-live="polite">
                <h4 className="text-base font-bold text-room-hi">{stageText.title}</h4>
                <p className="mt-1 text-sm">{stageText.text}</p>
              </div>
            ) : (
              <>
                <div className="border-b border-[var(--room-line)] pb-3.5">
                  <p className="text-sm text-room-hi">{text.policyQuestion}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {POLICIES.map((option) => (
                      <ChoiceButton
                        key={option.id}
                        pressed={option.id === policy.id}
                        onClick={() => setPolicy(option)}
                        className="px-2.5"
                      >
                        {text.policies[option.id]}
                      </ChoiceButton>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-bold break-words text-room-hi">
                    {selected.name}
                  </h4>
                  <p className="mt-1 text-sm">{text.resources[selectedId].seen}</p>
                </div>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {selected.candidates.map(({ application, score }, rank) => (
                    <li key={application}>
                      <span
                        className={cn(
                          "flex justify-between",
                          rank === 0 && "text-room-hi"
                        )}
                      >
                        <span>{text.applications[APPLICATIONS[application]]}</span>
                        <span>{score}%</span>
                      </span>
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-[var(--room-line)]">
                        <span
                          className={cn(
                            "block h-full",
                            rank === 0 ? "bg-room-accent" : "bg-room-low"
                          )}
                          style={{ width: `${score}%` }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-[var(--room-line)] pt-3.5 text-sm">
                  {text.resources[selectedId].why}
                </p>
                <p
                  aria-live="polite"
                  className="text-lg leading-tight font-bold"
                  style={{ color: STATUS_COLORS[selectedStatus] }}
                >
                  {text.statuses[selectedStatus]}
                </p>
                {selectedStatus !== "automatic" && (
                  <div className="flex gap-2">
                    <ChoiceButton className="flex-1" onClick={() => decide("approved")}>
                      {text.approve}
                    </ChoiceButton>
                    <ChoiceButton className="flex-1" onClick={() => decide("rejected")}>
                      {text.reject}
                    </ChoiceButton>
                  </div>
                )}
              </>
            )
          }
        />

        <p className="text-sm">{text.sampleNote}</p>
      </div>
    </MotionConfig>
  );
};

export default MappingDemo;
