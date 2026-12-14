"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { contact, contactLink, nav } from "@/lib/content";
import { startScroll, stopScroll } from "@/lib/lenis";
import { EASE_OUT_EXPO, introDelay } from "@/lib/motion";
import SmartLink from "./ui/SmartLink";

/** In-page sections the header tracks (to highlight "Sectors"/"Approach"). */
const TRACKED = ["projects", "sectors", "approach"];

/** Which tracked section is in the middle band of the screen right now. */
function useActiveSection(pathname: string) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        setActive(TRACKED.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    TRACKED.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);

  return active;
}

/** Is this nav link the current location? Section links win over their page. */
function isCurrent(href: string, pathname: string, section: string | null) {
  const [path, hash] = href.split("#");
  const page = path || "/";
  if (hash) return page === pathname && section === hash;
  const onPage = pathname === page || (page !== "/" && pathname.startsWith(`${page}/`));
  const sectionLinkActive = nav.some((n) => {
    const [p, h] = n.href.split("#");
    return h && (p || "/") === page && h === section;
  });
  return onPage && !sectionLinkActive;
}

export default function Header() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);
  const [delay] = useState(introDelay);
  const section = useActiveSection(pathname);

  // Transparent over a page's dark hero (marked data-hero), solid after it.
  const update = (y: number) => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    setSolid(hero ? y > hero.offsetHeight - 80 : true);
    setShowTop(y > window.innerHeight * 1.5);
  };
  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => {
    const id = requestAnimationFrame(() => update(window.scrollY));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  // Pause the page behind the mobile menu; Escape closes it.
  useEffect(() => {
    if (!open) return;
    stopScroll();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      startScroll();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onDark = !solid && !open;
  const tone = onDark ? "text-paper" : "text-ink";
  const contactActive = pathname === contactLink.href;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid && !open ? "border-b border-ink/10 bg-paper/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-6 px-6 md:px-10">
          <SmartLink
            href="/"
            onClick={() => setOpen(false)}
            className={`flex shrink-0 items-baseline gap-3 ${tone}`}
          >
            <span className="sr-only">Beglin Woods Architects, home</span>
            <span aria-hidden className="font-serif text-2xl tracking-tight">
              B<span className="italic text-clay">W</span>A
            </span>
            <span aria-hidden className="hidden text-[11px] uppercase tracking-[0.28em] opacity-70 xl:inline">
              Beglin Woods Architects
            </span>
          </SmartLink>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className={`flex items-center gap-1 text-sm ${tone}`}>
              {nav.map((item) => {
                const current = isCurrent(item.href, pathname, section);
                return (
                  <li key={item.href}>
                    <SmartLink
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className={`relative block rounded-full px-4 py-2 transition-opacity duration-300 ${
                        current ? "" : "opacity-75 hover:opacity-100"
                      }`}
                    >
                      {item.label}
                      {current && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-4 -bottom-0.5 h-px bg-clay"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </SmartLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <SmartLink
              href={contactLink.href}
              aria-current={contactActive ? "page" : undefined}
              className={`hidden rounded-full px-5 py-2.5 text-sm transition-colors duration-300 sm:inline-block ${
                onDark ? "bg-paper text-ink hover:bg-clay hover:text-paper" : "bg-ink text-paper hover:bg-clay"
              } ${contactActive ? "ring-2 ring-clay ring-offset-2 ring-offset-transparent" : ""}`}
            >
              Start a project
            </SmartLink>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`relative grid h-11 w-11 place-items-center lg:hidden ${tone}`}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-out-expo ${
                  open ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-out-expo ${
                  open ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Reading progress */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-clay"
          style={{ scaleX: scrollYProgress, opacity: open ? 0 : 1 }}
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper px-6 pb-8 pt-24 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <nav aria-label="Mobile">
              <ul className="border-t border-ink/10">
                {[{ label: "Home", href: "/" }, ...nav, contactLink].map((item, i) => {
                  const current =
                    item.href === "/" ? pathname === "/" && !section : isCurrent(item.href, pathname, section);
                  return (
                    <li key={item.href} className="overflow-hidden border-b border-ink/10">
                      <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.12 + i * 0.04 }}
                      >
                        <SmartLink
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={current ? "page" : undefined}
                          className="flex items-baseline gap-4 py-3"
                        >
                          <span className="w-6 font-serif text-sm text-clay-deep">{String(i + 1).padStart(2, "0")}</span>
                          <span className={`font-serif text-4xl leading-tight ${current ? "italic text-clay" : ""}`}>
                            {item.label}
                          </span>
                        </SmartLink>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-auto space-y-1 pt-8 text-sm text-stone">
              <p>{contact.street}</p>
              <a href={`tel:${contact.phones[0].replace(/\s/g, "")}`} className="block">
                {contact.phones[0]}
              </a>
              <a href={`mailto:${contact.email}`} className="block">
                {contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && !open && section !== "projects" && (
          <motion.a
            href="#top"
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-ink text-paper shadow-lg shadow-ink/20 transition-colors hover:bg-clay md:bottom-8 md:right-8"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            ↑
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
