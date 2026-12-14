"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { coverOf, featuredProjects, projects } from "@/lib/projects";
import SectionLabel from "./ui/SectionLabel";

const featured = featuredProjects();

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Pixels of page scroll per pixel of sideways movement in the pinned gallery. */
const SCROLL_RATIO = 0.55;

/**
 * Desktop: the section pins and the project strip scrolls sideways as you scroll down.
 * Mobile / reduced motion: a native swipeable row with scroll snapping.
 */
export default function FeaturedProjects() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;
        const bar = section.current?.querySelector<HTMLElement>(".p-progress");
        const setBar = bar ? gsap.quickSetter(bar, "scaleX") : null;

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            // The strip moves faster than the page scrolls, so the pinned
            // stretch stays short and never feels like the page is stuck.
            end: () => `+=${Math.round(distance() * SCROLL_RATIO)}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setBar?.(self.progress),
          },
        });

        // Inner image parallax, tied to the horizontal movement.
        gsap.utils.toArray<HTMLElement>(".p-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section
      id="projects"
      ref={section}
      className="relative overflow-hidden bg-ink text-paper lg:h-screen"
    >
      <div className="flex h-full flex-col justify-center py-24 lg:pb-0 lg:pt-[72px]">
        <div className="mx-auto mb-8 flex w-full max-w-[1600px] items-end justify-between gap-6 px-6 md:px-10 lg:mb-[min(2.5rem,4svh)]">
          <div>
            <SectionLabel index="02" light>
              Selected work
            </SectionLabel>
            <h2 className="mt-5 font-serif text-5xl font-light leading-none tracking-tight md:text-7xl lg:text-[min(4.5rem,9svh)]">
              Built across <span className="italic text-clay">East Africa</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-relaxed text-paper/60 md:block">
            Each building emerges from its own brief. We avoid architectural stereotypes and design
            for the climate, culture and economics of every site.
          </p>
        </div>

        <div
          ref={track}
          className="flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-4 md:scroll-px-10 [scrollbar-width:none] md:gap-8 md:px-10 lg:snap-none lg:overflow-visible lg:pb-0"
        >
          {featured.map((p, i) => {
            const img = coverOf(p);
            return (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group block w-[82vw] shrink-0 snap-start sm:w-[60vw] lg:w-[min(38vw,calc((100svh-370px)*4/3))] xl:w-[min(34vw,calc((100svh-370px)*4/3))]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-paper/5">
                  <div className="p-img absolute -inset-x-[10%] inset-y-0">
                    <Image
                      src={img.src}
                      alt={`${p.name}, ${p.sector}`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 85vw"
                      className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1 text-[11px] uppercase tracking-[0.2em] backdrop-blur">
                    {p.sector}
                  </span>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                    →
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-paper/15 pt-4">
                  <h3 className="truncate font-serif text-2xl md:text-3xl">{p.name}</h3>
                  <span className="shrink-0 font-serif text-sm text-paper/60">
                    {String(i + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-sm text-paper/55">{p.location ?? "East Africa"}</p>
              </Link>
            );
          })}

          <Link
            href="/projects"
            className="group flex w-[60vw] shrink-0 snap-start flex-col justify-center border border-paper/15 p-10 transition-colors duration-500 hover:bg-clay sm:w-[40vw] lg:w-[24vw]"
          >
            <span className="font-serif text-4xl leading-tight">
              See all <span className="italic">{projects.length}</span> projects
            </span>
            <span className="mt-6 text-3xl transition-transform duration-500 group-hover:translate-x-3">
              →
            </span>
          </Link>
        </div>

        <div className="mx-auto mt-[min(2.5rem,4svh)] hidden w-full max-w-[1600px] px-10 lg:block">
          <div className="h-px w-full bg-paper/15">
            <div className="p-progress h-px origin-left scale-x-0 bg-clay" />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-paper/60">
            <span>Keep scrolling to browse →</span>
            <a href="#sectors" className="transition-colors hover:text-clay">
              Skip to sectors ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
