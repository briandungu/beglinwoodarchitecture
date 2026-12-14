"use client";

import { useEffect, useRef } from "react";
import { useCurrentYear } from "@/lib/useCurrentYear";
import { animate, useInView } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FOUNDED, manifesto } from "@/lib/content";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

export default function Manifesto() {
  const section = useRef<HTMLElement>(null);
  const years = useCurrentYear() - FOUNDED;

  useGSAP(
    () => {
      const words = gsap.utils.toArray<HTMLElement>(".m-word");
      gsap.fromTo(
        words,
        { opacity: 0.5 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".m-text",
            start: "top 78%",
            end: "bottom 50%",
            scrub: 0.6,
          },
        },
      );
    },
    { scope: section },
  );

  const stats = [
    { value: years, suffix: "+", label: "Years designing in Kenya and East Africa" },
    { value: 7, suffix: "", label: "Sectors, from family homes to hospitals" },
    { value: 6, suffix: "", label: "Disciplines under one roof" },
    { value: 4, suffix: "", label: "Directors who design every concept" },
  ];

  return (
    <section id="practice" ref={section} className="relative px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <SectionLabel index="01">The practice</SectionLabel>

        <p className="sr-only">{manifesto}</p>
        {/* Visual copy: words brighten as you scroll. Screen readers get the sentence above. */}
        <p
          aria-hidden
          className="m-text mt-12 max-w-6xl font-serif text-[8.5vw] font-light leading-[1.08] tracking-[-0.02em] md:text-[4.4vw]"
        >
          {manifesto.split(" ").map((word, i) => (
            <span key={i} className="m-word">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="mt-20 grid gap-y-12 border-t border-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="pr-8">
              <p className="font-serif text-7xl font-light tracking-tight md:text-8xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-stone">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
