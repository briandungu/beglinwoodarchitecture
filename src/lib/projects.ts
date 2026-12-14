import { projects as data } from "./projects-data";
import { SECTORS, type Photo, type Project, type SectorName } from "./types";

// Extra interior photography of the Dusit Princess (from the firm's 2023 news post).
const extra: Record<string, Photo[]> = {
  "dusit-princess-hotel-nairobi": [
    { src: "/images/dusit-restaurant.jpg", width: 962, height: 1087 },
    { src: "/images/dusit-dining.jpg", width: 945, height: 1092 },
    { src: "/images/dusit-cover.jpg", width: 962, height: 812 },
  ],
};

export const projects: Project[] = data.map((p) => ({
  ...p,
  images: [...p.images, ...(extra[p.slug] ?? [])],
}));

export const sectorSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const sectors = SECTORS.map((name) => ({
  name,
  slug: sectorSlug(name),
  count: projects.filter((p) => p.sector === name).length,
}));

export const sectorFromSlug = (slug: string | null | undefined): SectorName | null =>
  SECTORS.find((s) => sectorSlug(s) === slug) ?? null;

export const coverOf = (p: Project) => p.images[p.cover] ?? p.images[0];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const featuredProjects = () =>
  projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

/** Previous and next project, wrapping around, for the project page footer. */
export function neighbours(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

export const relatedProjects = (p: Project, limit = 3) =>
  projects.filter((x) => x.sector === p.sector && x.slug !== p.slug).slice(0, limit);
