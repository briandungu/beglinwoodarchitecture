"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { services } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";

export default function Services({ index = "04" }: { index?: string }) {
  const imgWrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imgWrap, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(18% 12% 18% 12%)", "inset(0% 0% 0% 0%)"]);

  return (
    <section id="services" className="bg-sand px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionLabel index={index}>What we do</SectionLabel>
            <Reveal>
              <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] tracking-tight md:text-7xl">
                One studio, <br />
                <span className="italic">from sketch to site.</span>
              </h2>
            </Reveal>

            <motion.div
              ref={imgWrap}
              style={{ clipPath: clip }}
              className="relative mt-14 aspect-[4/3] overflow-hidden"
            >
              <motion.div className="absolute -inset-y-[14%] inset-x-0" style={{ y }}>
                <Image
                  src="/images/dusit-dining.jpg"
                  alt="Arched booth seating in the Dusit Hotel Nairobi restaurant"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <p className="absolute bottom-4 left-4 bg-paper/90 px-3 py-1.5 text-xs uppercase tracking-[0.2em]">
                Interiors · Dusit Hotel Nairobi
              </p>
            </motion.div>
          </div>

          <ol className="self-end">
            {services.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: i * 0.05 }}
                className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/15 py-8 last:border-b"
              >
                  <span className="pt-2 font-serif text-sm text-clay-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl transition-colors duration-300 group-hover:text-clay-deep md:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-md leading-relaxed text-stone">{s.text}</p>
                  </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
