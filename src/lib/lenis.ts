import type Lenis from "lenis";

// The single Lenis instance, shared so the header can pause scrolling
// behind the mobile menu and scroll to sections programmatically.
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

/** Height of the fixed header; matches `scroll-padding-top` in globals.css. */
export const HEADER_HEIGHT = 72;

/** Smooth-scroll to a "#id" (or to the very top), with or without Lenis. */
export function scrollToHash(hash: string) {
  let target: HTMLElement | 0 | null = hash === "#top" ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  // A pinned section is moved inside its GSAP spacer; aim for the spacer so we
  // land at the start of the pinned stretch, not its end.
  // Lenis already leaves room for the fixed header (it reads scroll-padding-top).
  let offset = 0;
  if (target !== 0 && target.parentElement?.classList.contains("pin-spacer")) {
    target = target.parentElement;
    offset = HEADER_HEIGHT; // pinned sections pad themselves: land exactly on the pin
  }
  if (instance) {
    instance.start();
    instance.scrollTo(target, { offset: target === 0 ? 0 : offset, force: true });
  } else {
    // Native scrolling (touch screens, reduced motion): same landing spot.
    const top = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT + offset;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  }
  history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
}

export const getLenis = () => instance;
export const stopScroll = () => instance?.stop();
export const startScroll = () => instance?.start();
