/* Sample resources and match scores for the business mapping demo. */

import type { IconKind } from "./NodeIcon";

export type LinkStatus = "automatic" | "approved" | "rejected" | "review";
export type Decision = Extract<LinkStatus, "approved" | "rejected">;

export type ApplicationId = "checkout" | "orders" | "reporting" | "payroll";
export type ResourceId = "api" | "cache" | "database" | "legacy" | "job" | "bucket";
export type PolicyId = "cost" | "security" | "audit";

export type SearchedApplicationId =
  ApplicationId | "support" | "marketing" | "warehouse" | "website";
export type SearchKind = "keyword" | "meaning";
export type Clue = "name" | "details" | "surroundings";

export interface Candidate {
  /** Index into APPLICATIONS. */
  application: number;
  /** Match score, in percent. */
  score: number;
  /** Which of the two searches turned it up. */
  foundBy: SearchKind[];
}

export interface Resource {
  id: ResourceId;
  name: string;
  icon: IconKind;
  /** Best first. */
  candidates: Candidate[];
  /** What the model's answer rests on. */
  citedClues: Clue[];
}

export const APPLICATIONS: ApplicationId[] = [
  "checkout",
  "orders",
  "reporting",
  "payroll",
];

/** Everything the searches look through. Only some ever come up. */
export const SEARCHED_APPLICATIONS: SearchedApplicationId[] = [
  "checkout",
  "support",
  "orders",
  "marketing",
  "warehouse",
  "reporting",
  "website",
  "payroll",
];

export const CLUES: Clue[] = ["name", "details", "surroundings"];

const candidate = (
  application: ApplicationId,
  score: number,
  ...foundBy: SearchKind[]
): Candidate => ({
  application: APPLICATIONS.indexOf(application),
  score,
  foundBy,
});

export const RESOURCES: Resource[] = [
  {
    id: "api",
    name: "prod-chk-api-01",
    icon: "machine",
    candidates: [
      candidate("checkout", 97, "keyword", "meaning"),
      candidate("orders", 31, "meaning"),
      candidate("reporting", 12, "meaning"),
    ],
    citedClues: ["name", "details"],
  },
  {
    id: "cache",
    name: "chk-cache-eu",
    icon: "cache",
    candidates: [
      candidate("checkout", 83, "keyword"),
      candidate("orders", 46, "meaning"),
      candidate("reporting", 9, "meaning"),
    ],
    citedClues: ["name"],
  },
  {
    id: "database",
    name: "ord-db-main",
    icon: "database",
    candidates: [
      candidate("orders", 94, "keyword", "meaning"),
      candidate("checkout", 52, "meaning"),
      candidate("reporting", 37, "meaning"),
    ],
    citedClues: ["details"],
  },
  {
    id: "legacy",
    name: "vm-legacy-03",
    icon: "machine",
    candidates: [
      candidate("orders", 58, "meaning"),
      candidate("checkout", 41, "meaning"),
      candidate("payroll", 35, "meaning"),
    ],
    citedClues: ["surroundings"],
  },
  {
    id: "job",
    name: "etl-nightly-7",
    icon: "job",
    candidates: [
      candidate("reporting", 88, "keyword", "meaning"),
      candidate("orders", 44, "meaning"),
      candidate("payroll", 10, "meaning"),
    ],
    citedClues: ["details", "surroundings"],
  },
  {
    id: "bucket",
    name: "hr-files-bucket",
    icon: "bucket",
    candidates: [
      candidate("payroll", 91, "keyword", "meaning"),
      candidate("orders", 14, "meaning"),
      candidate("reporting", 11, "meaning"),
    ],
    citedClues: ["name", "details"],
  },
];

/** Search finds the right app but does not know it: the best comes back last. */
export const retrievalOrder = ({ candidates }: Resource): Candidate[] => [
  ...candidates.slice(1),
  candidates[0],
];

/** How sure the match must be before nobody has to check it. */
export const POLICIES: { id: PolicyId; threshold: number }[] = [
  { id: "cost", threshold: 55 },
  { id: "security", threshold: 85 },
  // Out of reach on purpose: an audit trusts no automatic link.
  { id: "audit", threshold: 101 },
];

/** A person's decision always outranks the score. */
export const linkStatus = (
  score: number,
  threshold: number,
  decision: Decision | undefined
): LinkStatus => decision ?? (score >= threshold ? "automatic" : "review");
