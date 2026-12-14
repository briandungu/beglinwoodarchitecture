"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  compact?: boolean;
};

/** Dark opening band for inner pages; the fixed header sits on it transparently. */
export default function PageHero({ eyebrow, title, intro, image, imageAlt = "", children, compact = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section
      ref={ref}
      id="top"
      data-hero
      className={`relative flex flex-col justify-end overflow-hidden bg-ink px-6 pb-14 text-paper md:px-10 md:pb-20 ${
        compact ? "min-h-[56svh] pt-36" : "min-h-[78svh] pt-40"
      }`}
    >
      {image && (
        <motion.div className="absolute inset-0" style={{ y }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: EASE_OUT_EXPO }}
          >
            <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        </motion.div>
      )}

      <div className="relative mx-auto w-full max-w-[1600px]">
        <motion.p
          className="text-xs uppercase tracking-[0.3em] text-paper/70"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.1 }}
        >
          {eyebrow}
        </motion.p>
        <div className="overflow-hidden pb-[0.08em]">
          <motion.h1
            className="mt-5 max-w-5xl font-serif text-[13vw] font-light leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-8xl"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: 0.15 }}
          >
            {title}
          </motion.h1>
        </div>
        {intro && (
          <motion.div
            className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO, delay: 0.35 }}
          >
            {intro}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
