import Link from "next/link";
import { getAllNews, newsCards } from "@/lib/news";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";
import NewsGrid from "./NewsGrid";

/** Homepage news strip: the four newest posts from content/news. */
export default function Press() {
  const posts = newsCards(getAllNews().slice(0, 4));

  return (
    <section id="press" className="border-t border-ink/15 px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="07">News & recognition</SectionLabel>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
              Award-winning work, <span className="italic text-clay">noticed across Africa.</span>
            </h2>
          </Reveal>
          <Link
            href="/news"
            className="inline-flex shrink-0 items-center gap-3 self-start border-b border-ink pb-1 text-sm transition-colors hover:border-clay hover:text-clay md:self-end"
          >
            All news <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="mt-16">
          <NewsGrid posts={posts} />
        </div>
      </div>
    </section>
  );
}
