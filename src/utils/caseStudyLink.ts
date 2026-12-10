import type { Project } from "../types";

/** Index of the project a `#case-study` link points at, or null. */
export const projectFromHash = (projects: Project[], hash: string): number | null => {
  const target = hash.replace(/^#/, "");
  if (!target) return null;
  const index = projects.findIndex((project) => project.caseStudy === target);
  return index === -1 ? null : index;
};
