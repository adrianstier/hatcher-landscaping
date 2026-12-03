import { portfolio } from "@/lib/projects";

// Compatibility export; verified associations now live with each project.
export const projectImages: Record<string, string[]> = Object.fromEntries(
  portfolio.map((project) => [project.name, project.images]),
);
