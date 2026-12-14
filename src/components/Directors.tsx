"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { directors } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";

/**
 * The four Directors. On the homepage: portraits with a one-line summary.
 * On the About page (`detailed`): the full biography under each portrait.
 */
export default function Directors({ detailed = false }: { detailed?: boolean }) {
  return (
    <section id={detailed ? "directors" : "studio"} className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index={detailed ? "02" : "06"}>{detailed ? "Directors" : "The studio"}</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
                Four directors. <span className="italic text-clay">Every concept.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md leading-relaxed text-stone">
              The Directors generate all concept design work and model every project in 3D. A
              drawing office, a site supervision team and an admin team carry it through.
            </p>
            {!detailed && (
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-3 border-b border-ink pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
              >
                Meet the studio <span aria-hidden>→</span>
              </Link>
            )}
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {directors.map((d, i) => (
            <motion.li
              key={d.name}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: i * 0.08 }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                <Image
                  src={d.photo}
                  alt={`Portrait of ${d.name}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top grayscale transition duration-[1.2s] ease-out-expo group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-clay transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.25em] text-clay-deep">{d.role}</p>
              <h3 className="mt-2 font-serif text-3xl">{d.name}</h3>
              {detailed ? (
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-stone">
                  {d.bio.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-stone">{d.short}</p>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
