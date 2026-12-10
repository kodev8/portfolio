import {
  Building2,
  GitPullRequest,
  Route,
  Search,
  ShieldAlert,
  UserCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { cn } from "../../../utils";
import { BUILT_FOR } from "./built";
import { caseStudyText } from "../../../constants";
import type { BuiltId, FeatureId } from "../../../types";

/** Inventory and findings have no demo, so they appear in the overview only. */
type CardId = Exclude<BuiltId, "inventory" | "findings">;

const CARDS: Record<CardId, { Icon: LucideIcon; technologies: string[] }> = {
  simulator: {
    Icon: Route,
    technologies: ["Python", "Terraform", "AWS", "GCP", "Azure"],
  },
  attackPaths: {
    Icon: ShieldAlert,
    technologies: ["Python", "Rust", "rustworkx", "PostgreSQL"],
  },
  changeGuardian: {
    Icon: GitPullRequest,
    technologies: ["Python", "Terraform", "Docker"],
  },
  trafficPipeline: {
    Icon: Workflow,
    technologies: ["Python", "PostgreSQL", "DuckDB", "Parquet"],
  },
  outsideParties: {
    Icon: Building2,
    technologies: ["FastAPI", "dbt", "React", "TypeScript"],
  },
  matching: { Icon: Search, technologies: ["Python", "FAISS"] },
  review: { Icon: UserCheck, technologies: ["vLLM", "Qwen", "AWS ECS"] },
};

const BuiltCards = ({ feature }: { feature: FeatureId }) => {
  const { language } = useLanguage();
  const text = caseStudyText[language];
  const cards = BUILT_FOR[feature] as CardId[];

  return (
    <section>
      <h3 className="text-xl font-bold tracking-[-0.02em] text-room-hi">
        {text.builtTitle}
      </h3>
      <ul
        className={cn(
          "mt-3.5 grid gap-3.5 sm:grid-cols-2",
          cards.length === 3 && "lg:grid-cols-3"
        )}
      >
        {cards.map((id) => {
          const { Icon, technologies } = CARDS[id];
          return (
            <li
              key={id}
              className="flex flex-col rounded-2xl border border-[var(--room-line)] bg-room-raised p-4.5"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-room-accent/12 text-room-accent">
                <Icon className="size-5" aria-hidden />
              </span>
              <h4 className="mt-3 text-base leading-snug font-bold text-room-hi">
                {text.built[id].title}
              </h4>
              <p className="mt-1.5 mb-4 text-sm leading-relaxed">
                {text.built[id].text}
              </p>
              <span className="mt-auto flex flex-wrap gap-1.5">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-[var(--room-line-strong)] px-2 py-1 font-mono text-[11px]"
                  >
                    {technology}
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default BuiltCards;
