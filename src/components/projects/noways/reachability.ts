/*
 * A toy of the reachability simulator: one made-up cloud, answered from its
 * configuration alone. Pure, so the demo and its tests share one source.
 */

export type Endpoint = "internet" | "webServer" | "database" | "analyticsJob";
export type NetworkNode = Endpoint | "gateway" | "loadBalancer" | "nat" | "peering";
export type Port = 443 | 22 | 5432;

export interface NetworkConfig {
  /** Firewall lets anyone reach the web server on 22. */
  sshOpen: boolean;
  databasePublic: boolean;
  /** Firewall lets anyone reach the database on 5432. */
  databaseFirewallOpen: boolean;
  /** The shop and analytics networks are connected. */
  peered: boolean;
  nat: boolean;
}

export interface Connection {
  source: Endpoint;
  target: Endpoint;
  port: Port;
}

export type HopReason =
  | "analyticsNotPublic"
  | "databaseNotPublic"
  | "entersNetwork"
  | "loadBalancerForwards"
  | "peeringNotTransitive"
  | "noInternetRoute"
  | "noNat"
  | "natTranslates"
  | "defaultRoute"
  | "outboundAllowed"
  | "notConnected"
  | "peeringRoute"
  | "openToAll"
  | "allowsLoadBalancer"
  | "allowsSameNetwork"
  | "allowsWebServer"
  | "allowsShopNetwork"
  | "firewallDenies"
  | "databaseFirewallClosed"
  | "databaseFirewallBlocksPeer";

export interface Hop {
  node: NetworkNode;
  allowed: boolean;
  reason: HopReason;
}

export interface Trace {
  verdict: "allowed" | "blocked" | "same";
  /** Every node the traffic touched, ending at the block if there was one. */
  path: NetworkNode[];
  hops: Hop[];
}

export interface AttackStep {
  node: Endpoint;
  /** Port used to get in; null for the starting point. */
  port: Port | null;
}

export const ENDPOINTS: Endpoint[] = [
  "internet",
  "webServer",
  "database",
  "analyticsJob",
];
export const PORTS: Port[] = [443, 22, 5432];

export const SAFE_CONFIG: NetworkConfig = {
  sshOpen: false,
  databasePublic: false,
  databaseFirewallOpen: false,
  peered: true,
  nat: true,
};

export const CONFIG_KEYS = Object.keys(SAFE_CONFIG) as (keyof NetworkConfig)[];

const isInAnalytics = (endpoint: Endpoint) => endpoint === "analyticsJob";

/** Machines with a firewall in front of them. */
export type GuardedNode = Extract<Endpoint, "webServer" | "database" | "analyticsJob">;

export const GUARDED_NODES: GuardedNode[] = ["webServer", "database", "analyticsJob"];

export interface FirewallRule {
  source: "webServer" | "loadBalancer" | "shopNetwork" | "anyone";
  /** Null for whatever the rules above did not cover. */
  port: Port | null;
  allowed: boolean;
}

const BLOCK_THE_REST: FirewallRule = { source: "anyone", port: null, allowed: false };

/** A firewall's ingress rules as a visitor reads them: first match wins. */
export const firewallRules = (
  node: GuardedNode,
  config: NetworkConfig
): FirewallRule[] => {
  const openings: Record<GuardedNode, FirewallRule[]> = {
    webServer: [
      { source: "loadBalancer", port: 443, allowed: true },
      { source: "shopNetwork", port: 443, allowed: true },
      ...(config.sshOpen
        ? [{ source: "anyone", port: 22, allowed: true } as const]
        : []),
    ],
    database: [
      { source: "webServer", port: 5432, allowed: true },
      ...(config.databaseFirewallOpen
        ? [{ source: "anyone", port: 5432, allowed: true } as const]
        : []),
    ],
    analyticsJob: [{ source: "shopNetwork", port: 443, allowed: true }],
  };
  return [...openings[node], BLOCK_THE_REST];
};

/** The rule that lets traffic into `target`, or null when no rule does. */
const firewallRule = (
  { source, target, port }: Connection,
  config: NetworkConfig,
  viaLoadBalancer: boolean
): HopReason | null => {
  const sameNetwork = source !== "internet" && !isInAnalytics(source);
  if (target === "webServer") {
    if (port === 22 && config.sshOpen) return "openToAll";
    if (port === 443 && viaLoadBalancer) return "allowsLoadBalancer";
    if (port === 443 && sameNetwork) return "allowsSameNetwork";
  }
  if (target === "database" && port === 5432) {
    if (config.databaseFirewallOpen) return "openToAll";
    if (source === "webServer") return "allowsWebServer";
  }
  if (target === "analyticsJob" && port === 443 && sameNetwork) {
    return "allowsShopNetwork";
  }
  return null;
};

export const traceConnection = (
  connection: Connection,
  config: NetworkConfig
): Trace => {
  const { source, target, port } = connection;
  const path: NetworkNode[] = [source];
  const hops: Hop[] = [];

  if (source === target) return { verdict: "same", path, hops };

  const pass = (node: NetworkNode, reason: HopReason) => {
    path.push(node);
    hops.push({ node, allowed: true, reason });
  };
  const block = (node: NetworkNode, reason: HopReason): Trace => {
    if (path[path.length - 1] !== node) path.push(node);
    hops.push({ node, allowed: false, reason });
    return { verdict: "blocked", path, hops };
  };

  let viaLoadBalancer = false;

  if (source === "internet") {
    if (target === "analyticsJob") return block("gateway", "analyticsNotPublic");
    if (target === "database" && !config.databasePublic) {
      return block("gateway", "databaseNotPublic");
    }
    pass("gateway", "entersNetwork");
    if (target === "webServer" && port === 443) {
      pass("loadBalancer", "loadBalancerForwards");
      viaLoadBalancer = true;
    }
  } else if (target === "internet") {
    if (source === "analyticsJob") {
      return config.peered
        ? block("peering", "peeringNotTransitive")
        : block(source, "noInternetRoute");
    }
    if (source === "database" && !config.databasePublic) {
      if (!config.nat) return block(source, "noNat");
      pass("nat", "natTranslates");
    }
    pass("gateway", "defaultRoute");
    pass("internet", "outboundAllowed");
    return { verdict: "allowed", path, hops };
  } else if (isInAnalytics(source) !== isInAnalytics(target)) {
    if (!config.peered) return block(source, "notConnected");
    pass("peering", "peeringRoute");
  }

  const rule = firewallRule(connection, config, viaLoadBalancer);
  if (!rule) {
    // Routed all the way to the database, so the firewall is all that is left.
    if (target === "database" && port === 5432) {
      if (source === "internet") return block(target, "databaseFirewallClosed");
      if (isInAnalytics(source)) return block(target, "databaseFirewallBlocksPeer");
    }
    return block(target, "firewallDenies");
  }
  pass(target, rule);
  return { verdict: "allowed", path, hops };
};

/**
 * Shortest chain from the internet to the database. The public site on 443 is
 * meant to be reachable, so entry only counts on admin and data ports.
 */
export const findAttackPath = (config: NetworkConfig): AttackStep[] | null => {
  const reached = new Set<Endpoint>(["internet"]);
  const queue: AttackStep[][] = [[{ node: "internet", port: null }]];

  for (let chain = queue.shift(); chain; chain = queue.shift()) {
    const source = chain[chain.length - 1].node;
    for (const target of ENDPOINTS) {
      if (reached.has(target)) continue;
      const port = PORTS.find(
        (candidate) =>
          !(source === "internet" && candidate === 443) &&
          traceConnection({ source, target, port: candidate }, config).verdict ===
            "allowed"
      );
      if (!port) continue;
      reached.add(target);
      const extended = [...chain, { node: target, port }];
      if (target === "database") return extended;
      queue.push(extended);
    }
  }
  return null;
};

/** What the internet can now reach that it never should. */
export const findNewExposures = (config: NetworkConfig): AttackStep[] =>
  ENDPOINTS.flatMap((target) =>
    PORTS.filter(
      (port) =>
        port !== 443 &&
        traceConnection({ source: "internet", target, port }, config).verdict ===
          "allowed"
    ).map((port) => ({ node: target, port }))
  );
