"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { Photo } from "@/lib/types";
import { startScroll, stopScroll } from "@/lib/lenis";
import { EASE_OUT_EXPO } from "@/lib/motion";

/**
 * Project photographs in an editorial grid. Any photo opens a full-screen
 * lightbox: ← → to move, Esc to close, swipe on touch screens.
 */
export default function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastOpened = useRef(-1); // -1 until the lightbox has been opened once

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setOpen((i) => (i === null ? i : (i + step + photos.length) % photos.length));
    },
    [photos.length],
  );

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    stopScroll();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // Keep focus inside the dialog.
        const items = Array.from(document.querySelectorAll<HTMLElement>("[data-lightbox] button"));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
      document.documentElement.style.overflow = "";
    };
  }, [open, close, go]);

  const isOpen = open !== null;
  useEffect(() => {
    if (isOpen) closeBtn.current?.focus();
    else if (lastOpened.current >= 0) triggers.current[lastOpened.current]?.focus({ preventScroll: true });
  }, [isOpen]);

  const show = (i: number) => {
    lastOpened.current = i;
    setDir(1);
    setOpen(i);
  };

  // Editorial rhythm: wide, then pairs.
  const span = (i: number) => (i % 3 === 0 ? "md:col-span-2" : "");

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {photos.map((p, i) => (
          <motion.li
            key={p.src}
            className={span(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
          >
            <button
              type="button"
              ref={(el) => {
                triggers.current[i] = el;
              }}
              onClick={() => show(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-sand"
              style={{ aspectRatio: i % 3 === 0 ? "16 / 9" : "4 / 3" }}
            >
              <Image
                src={p.src}
                alt={`${name}, photo ${i + 1} of ${photos.length}. Open full screen`}
                fill
                sizes={i % 3 === 0 ? "(min-width: 768px) 90vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.03]"
              />
              <span aria-hidden className="absolute bottom-4 right-4 rounded-full bg-ink/60 px-3 py-1 text-xs text-paper opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                View ⤢
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            data-lightbox
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${name} photo ${open + 1} of ${photos.length}`}
            className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-paper backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between px-6 py-5 md:px-10">
              <p className="font-serif text-lg">
                {name} <span className="ml-3 text-sm tabular-nums text-paper/60">{String(open + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
              </p>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full border border-paper/20 text-xl transition-colors hover:bg-paper hover:text-ink"
                aria-label="Close (Esc)"
              >
                ×
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden" onClick={(e) => e.target === e.currentTarget && close()}>
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={open}
                  custom={dir}
                  className="absolute inset-x-4 inset-y-2 md:inset-x-24"
                  initial={{ opacity: 0, x: `${dir * 8}%` }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: `${dir * -8}%` }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) go(1);
                    else if (info.offset.x > 80) go(-1);
                  }}
                >
                  <Image
                    src={photos[open].src}
                    alt={`${name}, photo ${open + 1}`}
                    fill
                    sizes="100vw"
                    className="pointer-events-none select-none object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-paper/20 text-2xl transition-colors hover:bg-paper hover:text-ink md:grid"
                aria-label="Previous photo (←)"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-paper/20 text-2xl transition-colors hover:bg-paper hover:text-ink md:grid"
                aria-label="Next photo (→)"
              >
                →
              </button>
            </div>

            <div className="flex justify-center gap-2 px-6 py-5" aria-hidden>
              {photos.map((p, i) => (
                <span
                  key={p.src}
                  className={`h-1 rounded-full transition-all duration-500 ${i === open ? "w-8 bg-clay" : "w-3 bg-paper/25"}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
