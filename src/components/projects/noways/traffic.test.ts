import { describe, expect, it } from "vitest";
import { CONVERSATIONS, identifyParty, lineStatus } from "./traffic";

const rules = { partnerDeclared: false, ignoreSharedCdn: true };

describe("conversations", () => {
  it("collapses ten log records into five conversations", () => {
    expect(CONVERSATIONS).toHaveLength(5);
    expect(CONVERSATIONS.flatMap((conversation) => conversation.records)).toHaveLength(
      10
    );
  });

  it("routes every outside conversation through the NAT it was joined across", () => {
    const outside = CONVERSATIONS.filter(({ id }) =>
      ["payment", "partner", "cdn"].includes(id)
    );
    expect(outside).toHaveLength(3);
    for (const conversation of outside) expect(conversation.path[1]).toBe("nat");
  });
});

describe("identifyParty", () => {
  it("recognises a declared party by its domain", () => {
    expect(identifyParty("payment", rules)).toMatchObject({ status: "declared" });
  });

  it("flags an unknown address until someone declares it", () => {
    expect(identifyParty("partner", rules).status).toBe("undeclared");
    expect(identifyParty("partner", { ...rules, partnerDeclared: true }).status).toBe(
      "declared"
    );
  });

  it("credits a shared CDN address to nobody, and wrongly without that rule", () => {
    expect(identifyParty("cdn", rules).status).toBe("notCredited");
    expect(identifyParty("cdn", { ...rules, ignoreSharedCdn: false }).status).toBe(
      "wrongMatch"
    );
  });
});

describe("lineStatus", () => {
  it("stays neutral until outside parties are checked", () => {
    expect(lineStatus("partner", 3, rules)).toBe("neutral");
    expect(lineStatus("partner", 4, rules)).toBe("bad");
  });
});
