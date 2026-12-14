import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import NewsGrid from "@/components/NewsGrid";
import { getAllNews, newsCards } from "@/lib/news";

export const metadata: Metadata = {
  title: "News",
  description: "Openings, awards and features from Beglin Woods Architects.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  const posts = newsCards(getAllNews());

  return (
    <main>
      <PageHero
        eyebrow="News"
        title={
          <>
            Openings, awards <span className="italic text-clay">and features.</span>
          </>
        }
        compact
      />
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1600px]">
          <NewsGrid posts={posts} showExcerpt />
        </div>
      </section>
    </main>
  );
}
