import data from "../../content/data/projects.json";

export const portfolio = data.projects;
export type Project = (typeof portfolio)[number];
export function getProject(slug: string) {
  return portfolio.find((project) => project.slug === slug);
}
