"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { sectorDetails } from "@/lib/content";
import { sectors } from "@/lib/projects";
import { EASE_OUT_EXPO } from "@/lib/motion";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";

/** Sector index: hovering a row floats its photo beside the cursor (desktop). */
export default function Sectors() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });

  const place = (e: React.PointerEvent, jump: boolean) => {
    const box = listRef.current?.getBoundingClientRect();
    if (!box) return;
    const px = e.clientX - box.left;
    const py = e.clientY - box.top;
    if (jump) {
      // Appear under the cursor at once instead of springing in from a corner.
      [x, sx].forEach((v) => v.jump(px));
      [y, sy].forEach((v) => v.jump(py));
    } else {
      x.set(px);
      y.set(py);
    }
  };

  return (
    <section id="sectors" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionLabel index="03">Sectors</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-6xl">
                Low-cost homes as willingly as <span className="italic text-clay">five-star lodges.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm leading-relaxed text-stone">
                Our clients come from every cultural, ethnic and economic group. Many of our
                buildings have helped them grow and expand their businesses.
              </p>
              <Link
                href="/projects"
                className="mt-8 inline-flex items-center gap-3 border-b border-ink pb-1 text-sm transition-colors hover:border-clay hover:text-clay"
              >
                Browse all projects <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div
            ref={listRef}
            className="relative"
            onPointerEnter={(e) => place(e, true)}
            onPointerMove={(e) => place(e, false)}
            onPointerLeave={() => setActive(null)}
          >
            <ul className="border-t border-ink/15">
              {sectors.map((s, i) => (
                <li key={s.slug} onPointerEnter={() => setActive(i)}>
                  <Link
                    href={`/projects?sector=${s.slug}`}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    className="group relative flex items-center justify-between gap-6 border-b border-ink/15 py-6 md:py-7"
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span className="font-serif text-sm text-clay-deep">{String(i + 1).padStart(2, "0")}</span>
                      <h3
                        className={`font-serif text-3xl font-light tracking-tight transition-all duration-500 ease-out-expo md:text-5xl ${
                          active !== null && active !== i ? "opacity-30" : "opacity-100"
                        } group-hover:translate-x-3 group-hover:italic`}
                      >
                        {s.name}
                      </h3>
                    </div>
                    <span className="hidden text-right text-sm text-stone sm:block">
                      {sectorDetails[s.name].blurb}
                      <span className="mt-0.5 block text-xs uppercase tracking-[0.2em] text-clay-deep">
                        {s.count} projects →
                      </span>
                    </span>
                    {/* Small inline thumbnail on touch screens */}
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden md:hidden">
                      <Image src={sectorDetails[s.name].image} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[260px] w-[360px] md:block"
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-110%" }}
            >
              {/* All previews stay mounted (and loaded); only the active one is unmasked. */}
              {sectors.map((s, i) => (
                <motion.div
                  key={s.slug}
                  className="absolute inset-0 overflow-hidden shadow-2xl shadow-ink/30"
                  initial={false}
                  animate={
                    active === i
                      ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, zIndex: 2 }
                      : { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, zIndex: 1 }
                  }
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                >
                  <Image
                    src={sectorDetails[s.name].image}
                    alt=""
                    fill
                    sizes="360px"
                    loading="lazy"
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
