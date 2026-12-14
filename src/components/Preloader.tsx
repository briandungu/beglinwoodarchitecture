"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { EASE_OUT_EXPO, INTRO_CLASS, INTRO_SEEN_KEY } from "@/lib/motion";

/** Count-up curtain shown on the first homepage visit of a session. */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));
  const progress = useTransform(count, [0, 100], [0, 1]);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains(INTRO_CLASS)) {
      // Already seen this session (or reduced motion): skip straight to the page.
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }
    const finish = () => {
      setDone(true);
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {}
    };
    const controls = animate(count, 100, {
      duration: 1.3,
      ease: [0.65, 0, 0.35, 1],
      onComplete: finish,
    });
    // Fail-safe: never keep visitors behind the curtain if frames are throttled.
    const timer = window.setTimeout(finish, 3000);
    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [count]);

  return (
    <AnimatePresence onExitComplete={() => document.documentElement.classList.remove(INTRO_CLASS)}>
      {!done && (
        <motion.div
          key="preloader"
          data-preloader
          aria-hidden
          className="fixed inset-0 z-[100] flex-col justify-between bg-ink p-6 text-paper md:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        >
          <div className="flex items-start justify-between text-xs uppercase tracking-[0.3em] text-paper/60">
            <span>Beglin Woods Architects</span>
            <span>Kenya · Since 1991</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              className="font-serif text-[18vw] leading-none tracking-tight md:text-[12vw]"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            >
              B<span className="italic text-clay">W</span>A
            </motion.p>
          </div>

          <div className="flex items-end justify-between">
            <div className="h-px flex-1 origin-left bg-paper/20">
              <motion.div className="h-px origin-left bg-clay" style={{ scaleX: progress }} />
            </div>
            <motion.span className="ml-6 font-serif text-4xl tabular-nums md:text-6xl">
              {rounded}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
