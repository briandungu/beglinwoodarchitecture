import "server-only";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import type { NewsPost } from "./types";

/**
 * News lives in content/news/*.md, so the studio can publish an update by
 * adding one Markdown file. No developer and no website builder are needed.
 */
const DIR = path.join(process.cwd(), "content", "news");

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error("News post is missing its --- frontmatter --- block");
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return { meta, body: match[2] };
}

function load(file: string): NewsPost {
  const { meta, body } = parseFrontmatter(fs.readFileSync(path.join(DIR, file), "utf8"));
  for (const key of ["title", "date", "category", "cover", "excerpt"]) {
    if (!meta[key]) throw new Error(`content/news/${file} needs a "${key}:" line`);
  }
  return {
    slug: file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""),
    title: meta.title,
    date: meta.date,
    category: meta.category,
    cover: meta.cover,
    excerpt: meta.excerpt,
    source: meta.source || undefined,
    html: marked.parse(body, { async: false }),
  };
}

export function getAllNews(): NewsPost[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "README.md")
    .map(load)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getNews = (slug: string) => getAllNews().find((p) => p.slug === slug);

export const formatDate = (iso: string, style: "long" | "short" = "long") =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: style === "long" ? "numeric" : undefined,
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });

/** Card data for listings: everything except the article body. */
export const newsCards = (posts: NewsPost[]) =>
  posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    category: p.category,
    cover: p.cover,
    excerpt: p.excerpt,
    dateLabel: formatDate(p.date, "short"),
  }));
