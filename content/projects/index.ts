import { amaseProject } from "./amase";
import { brandOpinionProject } from "./brandOpinion";
import { cortevaProject } from "./corteva";
import { emsProject } from "./ems";
import { falahOneProject } from "./falahOne";
import { palungProject } from "./palung";
import { vtsProject } from "./vts";

export const projects = {
  amase: amaseProject,
  brandOpinion: brandOpinionProject,
  corteva: cortevaProject,
  ems: emsProject,
  vts: vtsProject,
  falahOne: falahOneProject,
  palung: palungProject,
} as const;

export type ProjectSlug = keyof typeof projects;

export function getProjectBySlug(slug: string) {
  return projects[slug as ProjectSlug] ?? null;
}

export function getProjects() {
  return Object.values(projects);
}
