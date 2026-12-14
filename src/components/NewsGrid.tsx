"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";

export type NewsCard = {
  slug: string;
  title: string;
  category: string;
  cover: string;
  excerpt: string;
  dateLabel: string;
  date: string;
};

/** Grid of news cards; used on the homepage (latest four) and on /news (all). */
export default function NewsGrid({ posts, showExcerpt = false }: { posts: NewsCard[]; showExcerpt?: boolean }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((p, i) => (
        <motion.li
          key={p.slug}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: (i % 4) * 0.08 }}
        >
          <Link href={`/news/${p.slug}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src={p.cover}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover grayscale-[35%] transition duration-[1.2s] ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
            <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-stone">
              <span className="text-clay-deep">{p.category}</span>
              <time dateTime={p.date}>{p.dateLabel}</time>
            </div>
            <h3 className="mt-3 font-serif text-2xl leading-snug decoration-clay decoration-1 underline-offset-4 group-hover:underline">
              {p.title}
            </h3>
            {showExcerpt && <p className="mt-3 text-sm leading-relaxed text-stone">{p.excerpt}</p>}
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
