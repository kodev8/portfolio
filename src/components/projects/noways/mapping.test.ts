import { describe, expect, it } from "vitest";
import {
  APPLICATIONS,
  POLICIES,
  RESOURCES,
  SEARCHED_APPLICATIONS,
  linkStatus,
  retrievalOrder,
} from "./mapping";

describe("linkStatus", () => {
  it("links on its own at or above the threshold", () => {
    expect(linkStatus(85, 85, undefined)).toBe("automatic");
  });

  it("asks a person below the threshold", () => {
    expect(linkStatus(84, 85, undefined)).toBe("review");
  });

  it("keeps a person's decision even when the threshold would now allow it", () => {
    expect(linkStatus(97, 55, "rejected")).toBe("rejected");
    expect(linkStatus(58, 85, "approved")).toBe("approved");
  });

  it("sends every resource to review under the audit policy", () => {
    const audit = POLICIES.find((policy) => policy.id === "audit")!;
    for (const resource of RESOURCES) {
      expect(linkStatus(resource.candidates[0].score, audit.threshold, undefined)).toBe(
        "review"
      );
    }
  });
});

describe("sample resources", () => {
  it("ranks candidates best first and points them at real applications", () => {
    for (const { name, candidates } of RESOURCES) {
      const scores = candidates.map((candidate) => candidate.score);
      expect(scores, name).toEqual([...scores].sort((a, b) => b - a));
      for (const { application } of candidates) {
        expect(APPLICATIONS[application], name).toBeDefined();
      }
    }
  });

  it("only searches up candidates that at least one search found", () => {
    for (const { name, candidates } of RESOURCES) {
      for (const { application, foundBy } of candidates) {
        expect(foundBy.length, name).toBeGreaterThan(0);
        expect(SEARCHED_APPLICATIONS).toContain(APPLICATIONS[application]);
      }
    }
  });

  it("gives re-ranking something to do for every resource", () => {
    for (const resource of RESOURCES) {
      const retrieved = retrievalOrder(resource);
      expect(retrieved, resource.name).not.toEqual(resource.candidates);
      expect(new Set(retrieved)).toEqual(new Set(resource.candidates));
    }
  });

  it("cites at least one clue for every answer", () => {
    for (const { name, citedClues } of RESOURCES) {
      expect(citedClues.length, name).toBeGreaterThan(0);
    }
  });
});
