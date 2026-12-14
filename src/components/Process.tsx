"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { steps } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import SectionLabel from "./ui/SectionLabel";

export default function Process({ index = "05" }: { index?: string }) {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" className="overflow-x-clip bg-ink px-6 py-28 text-paper md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel index={index} light>
            The way we work
          </SectionLabel>
          <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
            Exceptional quality, <span className="italic text-clay">within agreed cost and time.</span>
          </h2>
          <div className="relative mt-12 hidden aspect-[16/10] overflow-hidden lg:block">
            <Image
              src="/images/lakeside.jpg"
              alt="Residence seen across a lily pond, framed by palms"
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative">
        <div aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-paper/15">
          <motion.div className="h-full w-px origin-top bg-clay" style={{ scaleY: line }} />
        </div>
        <ol ref={list} className="relative pl-10 md:pl-14">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative pb-20 last:pb-0"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            >
              <span className="absolute -left-10 top-3 h-2.5 w-2.5 -translate-x-[4.5px] rounded-full bg-clay ring-4 ring-ink md:-left-14" />
              <p className="font-serif text-8xl font-light leading-none text-paper/10 md:text-9xl">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="-mt-8 font-serif text-4xl md:-mt-10 md:text-5xl">{s.title}</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/65">{s.text}</p>
            </motion.li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
