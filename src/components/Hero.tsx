"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { heroSlides } from "@/lib/content";
import { EASE_OUT_EXPO, introDelay } from "@/lib/motion";

const SLIDE_MS = 6500;

const lines = [
  { text: "Architecture", italic: false },
  { text: "shaped by Kenya.", italic: true },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [delay] = useState(introDelay);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, []);

  const slide = heroSlides[index];

  return (
    <section
      id="top"
      data-hero
      ref={ref}
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-paper"
    >
      <motion.div className="absolute inset-0" style={{ y: imageY }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.18 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.6, ease: "linear" }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Legibility gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/40" />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-14 md:px-10 md:pb-16"
      >
        {/* Entrance animations are plain CSS (globals.css) so the hero paints from the
            server HTML, before any JavaScript has loaded. */}
        <p className="hero-fade mb-6 text-xs uppercase tracking-[0.35em] text-paper/75" style={{ "--d": "0.5s" } as CSSProperties}>
          Architects · Interior Designers · Project Managers
        </p>

        <h1 className="font-serif text-[15vw] font-light leading-[0.9] tracking-[-0.03em] md:text-[9.5vw]">
          {lines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.08em]">
              <span
                className={`hero-rise block ${line.italic ? "italic text-sand" : ""}`}
                style={{ "--d": `${i * 0.12}s` } as CSSProperties}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div
          className="hero-fade mt-10 flex flex-col gap-8 border-t border-paper/25 pt-6 md:flex-row md:items-end md:justify-between"
          style={{ "--d": "0.4s" } as CSSProperties}
        >
          <p className="max-w-md text-base leading-relaxed text-paper/80 md:text-lg">
            Hotels, homes, workplaces, schools and hospitals, designed from our studio in
            Karen, Nairobi. Since 1991.
          </p>

          <div className="flex items-center gap-8">
            <div className="text-right" aria-live="polite">
              <p className="text-[11px] uppercase tracking-[0.3em] text-paper/60">Featured project</p>
              <div className="relative h-7 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={slide.slug}
                    className="whitespace-nowrap font-serif text-lg italic md:text-xl"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  >
                    <Link href={`/projects/${slide.slug}`} className="hover:text-clay">
                      {slide.project} →
                    </Link>
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex gap-2" role="tablist" aria-label="Hero images">
              {heroSlides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${s.project}`}
                  onClick={() => setIndex(i)}
                  className="relative h-10 w-10 py-[19px]"
                >
                  <span className="block h-0.5 w-full overflow-hidden bg-paper/25">
                    {i === index && (
                      <motion.span
                        className="block h-full origin-left bg-paper"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#practice"
        aria-label="Scroll to content"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 1.2 }}
      >
        <span className="block h-12 w-px overflow-hidden bg-paper/25">
          <motion.span
            className="block h-1/2 w-full bg-paper"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
