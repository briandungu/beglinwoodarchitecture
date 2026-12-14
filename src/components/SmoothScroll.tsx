"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";
import { getLenis, scrollToHash, setLenis } from "@/lib/lenis";
import { INTRO_CLASS, INTRO_DELAY_CLASS } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger
 * and Lenis stay in perfect sync. Skipped on touch screens and for reduced-motion users.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Positions are measured once fonts and photos have arrived; until then they
    // can be off, which shifts where the pinned gallery starts and ends.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    // Every in-page "#section" link goes through one scroll routine that knows
    // about the header height and pinned sections. Links that already handled
    // the click themselves (the header) are left alone.
    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#") return;
      e.preventDefault();
      scrollToHash(hash);
    };
    window.addEventListener("click", onAnchorClick);

    // Phones and tablets already scroll smoothly; Lenis would only cost battery and CPU.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        window.removeEventListener("load", refresh);
        window.removeEventListener("click", onAnchorClick);
      };
    }

    const lenis = new Lenis({ lerp: 0.12 });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    // Keep Lenis's idea of the page height in step with pin spacers.
    const resize = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", resize);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("click", onAnchorClick);
      ScrollTrigger.removeEventListener("refresh", resize);
      gsap.ticker.remove(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <RouteScroll />
      {children}
    </MotionConfig>
  );
}

/**
 * After a page change: start at the top (or at the linked #section), and
 * re-measure scroll positions for the new page's animations.
 */
function RouteScroll() {
  const pathname = usePathname();
  useEffect(() => {
    // The intro curtain belongs to the homepage; never carry it to other pages.
    if (pathname !== "/") document.documentElement.classList.remove(INTRO_CLASS, INTRO_DELAY_CLASS);
    const lenis = getLenis();
    const hash = window.location.hash;
    if (!hash) lenis?.scrollTo(0, { immediate: true, force: true });
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) scrollToHash(hash);
    }, 120);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}
