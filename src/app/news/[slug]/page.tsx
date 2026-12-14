import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { formatDate, getAllNews, getNews } from "@/lib/news";

export function generateStaticParams() {
  return getAllNews().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getNews(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date, images: [post.cover] },
  };
}

export default async function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = getNews(slug);
  if (!post) notFound();

  const all = getAllNews();
  const i = all.findIndex((p) => p.slug === post.slug);
  const newer = all[i - 1];
  const older = all[i + 1];

  return (
    <main>
      <PageHero
        eyebrow={`${post.category} · ${formatDate(post.date)}`}
        title={post.title}
        intro={post.excerpt}
        image={post.cover}
        compact
      />

      <article className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[200px_1fr]">
          <aside className="text-sm text-stone">
            <Link href="/news" className="hover:text-clay">
              ← All news
            </Link>
            <p className="mt-6 text-xs uppercase tracking-[0.25em]">Published</p>
            <time dateTime={post.date} className="mt-1 block text-ink">
              {formatDate(post.date)}
            </time>
            {post.source && (
              <>
                <p className="mt-6 text-xs uppercase tracking-[0.25em]">Original post</p>
                <a
                  href={post.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-clay-deep hover:underline"
                >
                  beglinwoods.com ↗
                </a>
              </>
            )}
          </aside>
          <div className="article max-w-2xl" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </article>

      <nav aria-label="More news" className="grid border-t border-ink/15 md:grid-cols-2">
        {[
          { label: "← Newer", p: newer },
          { label: "Older →", p: older },
        ].map(({ label, p }, k) =>
          p ? (
            <Link
              key={label}
              href={`/news/${p.slug}`}
              className={`group p-8 transition-colors hover:bg-sand md:p-12 ${k === 1 ? "md:border-l md:border-ink/15 md:text-right" : ""}`}
            >
              <span className="text-xs uppercase tracking-[0.3em] text-stone">{label}</span>
              <span className="mt-3 block font-serif text-2xl group-hover:text-clay md:text-3xl">{p.title}</span>
            </Link>
          ) : (
            <span key={label} className={k === 1 ? "md:border-l md:border-ink/15" : ""} />
          ),
        )}
      </nav>
    </main>
  );
}
