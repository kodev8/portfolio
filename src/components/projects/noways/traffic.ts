/* Sample flow logs, and what the pipeline makes of them. All made up. */

export type TrafficNode =
  "webServer" | "database" | "analyticsJob" | "nat" | "payment" | "partner" | "cdn";

export type OutsideNode = Extract<TrafficNode, "payment" | "partner" | "cdn">;

export type PipelineStage = 1 | 2 | 3 | 4;

export interface LogRecord {
  from: TrafficNode;
  to: TrafficNode;
  /** The same record delivered a second time. */
  duplicate?: boolean;
}

export interface Conversation {
  /** Named after the node it ends at. */
  id: TrafficNode;
  records: LogRecord[];
  path: TrafficNode[];
  steps: { stage: PipelineStage; key: ConversationStep }[];
}

export type ConversationStep =
  | "removedDuplicate"
  | "pairedViews"
  | "checkoutUsesOrders"
  | "keptAsIs"
  | "ordersFeedReporting"
  | "joinedAcrossNat"
  | "namedSender";

export interface BoundaryRules {
  partnerDeclared: boolean;
  ignoreSharedCdn: boolean;
}

export type PartyStatus = "declared" | "undeclared" | "notCredited" | "wrongMatch";

export type PartyKey =
  "payWell" | "unknown" | "parcelway" | "sharedCdn" | "wrongPublisher";

export interface Party {
  key: PartyKey;
  status: PartyStatus;
}

export type LineStatus = "neutral" | "good" | "bad" | "muted";

// Outside addresses come from the ranges reserved for documentation.
export const ADDRESSES: Record<TrafficNode, string> = {
  webServer: "10.0.1.10",
  database: "10.0.2.20",
  analyticsJob: "10.1.0.30",
  nat: "10.0.0.5",
  payment: "198.51.100.24",
  partner: "203.0.113.77",
  cdn: "192.0.2.80",
};

const OUTSIDE: OutsideNode[] = ["payment", "partner", "cdn"];

export const isOutside = (node: TrafficNode): node is OutsideNode =>
  (OUTSIDE as TrafficNode[]).includes(node);

export const CONVERSATIONS: Conversation[] = [
  {
    id: "database",
    records: [
      { from: "webServer", to: "database" },
      { from: "webServer", to: "database", duplicate: true },
      { from: "database", to: "webServer" },
    ],
    path: ["webServer", "database"],
    steps: [
      { stage: 2, key: "removedDuplicate" },
      { stage: 2, key: "pairedViews" },
      { stage: 3, key: "checkoutUsesOrders" },
    ],
  },
  {
    id: "analyticsJob",
    records: [{ from: "database", to: "analyticsJob" }],
    path: ["database", "analyticsJob"],
    steps: [
      { stage: 2, key: "keptAsIs" },
      { stage: 3, key: "ordersFeedReporting" },
    ],
  },
  ...OUTSIDE.map((node): Conversation => ({
    id: node,
    records: [
      { from: "webServer", to: node },
      { from: "nat", to: node },
    ],
    path: ["webServer", "nat", node],
    steps: [
      { stage: 2, key: "joinedAcrossNat" },
      { stage: 3, key: "namedSender" },
    ],
  })),
];

/** Who an outside address belongs to, under the rules the visitor has set. */
export const identifyParty = (node: OutsideNode, rules: BoundaryRules): Party => {
  if (node === "payment") return { key: "payWell", status: "declared" };
  if (node === "partner") {
    return rules.partnerDeclared
      ? { key: "parcelway", status: "declared" }
      : { key: "unknown", status: "undeclared" };
  }
  return rules.ignoreSharedCdn
    ? { key: "sharedCdn", status: "notCredited" }
    : { key: "wrongPublisher", status: "wrongMatch" };
};

const STATUS_LINES: Record<PartyStatus, LineStatus> = {
  declared: "good",
  undeclared: "bad",
  wrongMatch: "bad",
  notCredited: "muted",
};

export const lineStatus = (
  node: TrafficNode,
  stage: PipelineStage,
  rules: BoundaryRules
): LineStatus => {
  if (stage < 4) return "neutral";
  return isOutside(node) ? STATUS_LINES[identifyParty(node, rules).status] : "good";
};
