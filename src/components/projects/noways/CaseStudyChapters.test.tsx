import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CaseStudyChapters from "./CaseStudyChapters";

describe("CaseStudyChapters", () => {
  it("covers everything built, with no demo to pick from", () => {
    render(<CaseStudyChapters language="en" />);
    for (const name of [
      "Reachability simulator",
      "Outside parties",
      "Model and human review",
      "Cloud inventory",
      "Security findings",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
  });
});
