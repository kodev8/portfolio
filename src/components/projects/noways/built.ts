import type { BuiltId, FeatureId } from "../../../types";

/** What it took to build each demo's real counterpart. */
export const BUILT_FOR: Record<FeatureId, BuiltId[]> = {
  reachability: ["simulator", "attackPaths", "changeGuardian"],
  traffic: ["trafficPipeline", "outsideParties"],
  mapping: ["matching", "review"],
};

/** Everything built, in the order data moves through the product. */
export const ALL_BUILT: BuiltId[] = [
  "inventory",
  ...BUILT_FOR.reachability,
  ...BUILT_FOR.traffic,
  ...BUILT_FOR.mapping,
  "findings",
];
