export const SECTORS = [
  "Hotels and Lodges",
  "Residential Houses",
  "Residential Apartments",
  "Offices and Fit Outs",
  "Commercial",
  "Educational",
  "Healthcare and Research",
] as const;

export type SectorName = (typeof SECTORS)[number];

export type Photo = { src: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  sector: SectorName;
  location?: string;
  /** Position on the homepage strip (1 = first); absent = not featured. */
  featured?: number;
  /** Index into `images` of the cover photo. */
  cover: number;
  images: Photo[];
};

export type NewsPost = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: string;
  cover: string;
  excerpt: string;
  source?: string;
  html: string;
};
