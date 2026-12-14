"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { coverOf, projects, sectorFromSlug, sectors, sectorSlug } from "@/lib/projects";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Filterable grid of every project. The sector lives in ?sector= so views can be shared. */
export default function ProjectsBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = sectorFromSlug(params.get("sector"));
  const list = active ? projects.filter((p) => p.sector === active) : projects;

  const choose = (slug: string | null) => {
    const q = slug ? `?sector=${slug}` : "";
    router.replace(`${pathname}${q}`, { scroll: false });
  };

  const chips = [{ name: "All projects", slug: null as string | null, count: projects.length }, ...sectors];

  return (
    <section className="px-6 pb-28 pt-12 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1600px]">
        <div
          role="group"
          aria-label="Filter projects by sector"
          className="sticky top-[72px] z-20 -mx-6 flex gap-2 overflow-x-auto bg-paper/90 px-6 py-4 backdrop-blur-md [scrollbar-width:none] md:-mx-10 md:flex-wrap md:px-10"
        >
          <LayoutGroup id="chips">
            {chips.map((c) => {
              const on = (c.slug === null && !active) || (c.slug !== null && c.slug === (active && sectorSlug(active)));
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(c.slug)}
                  className={`relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                    on ? "border-ink text-paper" : "border-ink/15 text-ink/75 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="chip-bg"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {c.name} <span className={on ? "text-paper/60" : "text-stone"}>{c.count}</span>
                  </span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>

        <p aria-live="polite" className="mt-8 text-sm text-stone">
          Showing {list.length} {list.length === 1 ? "project" : "projects"}
          {active ? ` in ${active}` : " across seven sectors"}.
        </p>

        <motion.ul layout className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              const img = coverOf(p);
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: Math.min(i, 8) * 0.03 }}
                >
                  <Link href={`/projects/${p.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                      <Image
                        src={img.src}
                        alt={`${p.name}, ${p.sector}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
                      />
                      <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-paper opacity-0 transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                        →
                      </span>
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                      <h2 className="font-serif text-2xl leading-tight decoration-clay decoration-1 underline-offset-4 group-hover:underline">
                        {p.name}
                      </h2>
                      <span className="shrink-0 text-xs text-stone">{p.images.length} photos</span>
                    </div>
                    <p className="mt-1 text-sm text-stone">
                      {p.sector}
                      {p.location ? ` · ${p.location}` : ""}
                    </p>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
