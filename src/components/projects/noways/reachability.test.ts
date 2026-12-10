import { describe, expect, it } from "vitest";
import {
  GUARDED_NODES,
  SAFE_CONFIG,
  findAttackPath,
  findNewExposures,
  firewallRules,
  traceConnection,
  type Endpoint,
  type NetworkConfig,
  type Port,
  type Trace,
} from "./reachability";

const configWith = (changes: Partial<NetworkConfig>): NetworkConfig => ({
  ...SAFE_CONFIG,
  ...changes,
});

const trace = (
  source: Endpoint,
  target: Endpoint,
  port: Port,
  changes: Partial<NetworkConfig> = {}
) => traceConnection({ source, target, port }, configWith(changes));

const lastHop = ({ hops }: Trace) => hops[hops.length - 1];

describe("traceConnection", () => {
  it("lets a shopper reach the site through the load balancer", () => {
    const result = trace("internet", "webServer", 443);
    expect(result.verdict).toBe("allowed");
    expect(result.path).toEqual(["internet", "gateway", "loadBalancer", "webServer"]);
  });

  it("blocks SSH from the internet until the firewall opens it", () => {
    expect(trace("internet", "webServer", 22).verdict).toBe("blocked");
    expect(trace("internet", "webServer", 22, { sshOpen: true }).verdict).toBe(
      "allowed"
    );
  });

  it("stops at the gateway when the database has no public address", () => {
    const result = trace("internet", "database", 5432, { databaseFirewallOpen: true });
    expect(result.verdict).toBe("blocked");
    expect(lastHop(result)).toMatchObject({
      node: "gateway",
      reason: "databaseNotPublic",
    });
  });

  it("still blocks a public database while its firewall is closed", () => {
    const result = trace("internet", "database", 5432, { databasePublic: true });
    expect(lastHop(result)).toMatchObject({
      node: "database",
      reason: "databaseFirewallClosed",
    });
  });

  it("says the firewall is what stops a peered network reaching the database", () => {
    expect(lastHop(trace("analyticsJob", "database", 5432))).toMatchObject({
      node: "database",
      allowed: false,
      reason: "databaseFirewallBlocksPeer",
    });
    expect(
      trace("analyticsJob", "database", 5432, { databaseFirewallOpen: true }).verdict
    ).toBe("allowed");
    // Another port stays shut even with that firewall open.
    expect(lastHop(trace("analyticsJob", "database", 22)).reason).toBe(
      "firewallDenies"
    );
  });

  it("lets the web server query the database", () => {
    expect(trace("webServer", "database", 5432).verdict).toBe("allowed");
  });

  it("needs peering to cross between the two networks", () => {
    expect(trace("webServer", "analyticsJob", 443).verdict).toBe("allowed");
    expect(
      lastHop(trace("webServer", "analyticsJob", 443, { peered: false }))
    ).toMatchObject({ allowed: false, reason: "notConnected" });
  });

  it("does not let a peered network borrow its neighbour's way out", () => {
    expect(lastHop(trace("analyticsJob", "internet", 443))).toMatchObject({
      node: "peering",
      reason: "peeringNotTransitive",
    });
  });

  it("gives a private database a way out only through NAT", () => {
    expect(trace("database", "internet", 443).path).toContain("nat");
    expect(trace("database", "internet", 443, { nat: false }).verdict).toBe("blocked");
  });

  it("reports a connection to itself as neither allowed nor blocked", () => {
    expect(trace("webServer", "webServer", 443).verdict).toBe("same");
  });
});

describe("firewallRules", () => {
  it("lets only the web server into the database until opened to everyone", () => {
    const allowed = (databaseFirewallOpen: boolean) =>
      firewallRules("database", configWith({ databaseFirewallOpen }))
        .filter((rule) => rule.allowed)
        .map((rule) => rule.source);
    expect(allowed(false)).toEqual(["webServer"]);
    expect(allowed(true)).toEqual(["webServer", "anyone"]);
  });

  it("adds SSH to the web server's rules once it is opened", () => {
    const opensSsh = (sshOpen: boolean) =>
      firewallRules("webServer", configWith({ sshOpen })).some(
        (rule) => rule.port === 22 && rule.allowed
      );
    expect(opensSsh(false)).toBe(false);
    expect(opensSsh(true)).toBe(true);
  });

  it("always ends by blocking the rest", () => {
    for (const node of GUARDED_NODES) {
      const rules = firewallRules(node, SAFE_CONFIG);
      expect(rules[rules.length - 1], node).toEqual({
        source: "anyone",
        port: null,
        allowed: false,
      });
    }
  });

  it("lists nothing the simulator would not let through", () => {
    for (const node of GUARDED_NODES) {
      const source = node === "webServer" ? "internet" : "webServer";
      const { port } = firewallRules(node, SAFE_CONFIG)[0];
      expect(trace(source, node, port!).verdict, node).toBe("allowed");
    }
  });
});

describe("findAttackPath", () => {
  it("finds none in the safe network, where public 443 is intended", () => {
    expect(findAttackPath(SAFE_CONFIG)).toBeNull();
  });

  it("goes through the web server once SSH is open", () => {
    expect(findAttackPath(configWith({ sshOpen: true }))).toEqual([
      { node: "internet", port: null },
      { node: "webServer", port: 22 },
      { node: "database", port: 5432 },
    ]);
  });

  it("goes straight in when the database is public and open", () => {
    const path = findAttackPath(
      configWith({ databasePublic: true, databaseFirewallOpen: true })
    );
    expect(path?.map((step) => step.node)).toEqual(["internet", "database"]);
  });
});

describe("findNewExposures", () => {
  it("passes a change that opens nothing", () => {
    expect(findNewExposures(configWith({ databasePublic: true }))).toEqual([]);
  });

  it("names the endpoint and port a change exposes", () => {
    expect(findNewExposures(configWith({ sshOpen: true }))).toEqual([
      { node: "webServer", port: 22 },
    ]);
  });
});
