// Shared animation timing.
export const INTRO_DELAY = 1.75;

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * The homepage preloader plays once per browser session, on tablet and desktop
 * screens only (phones get the content straight away). An inline script in
 * the root layout adds `bw-intro` to <html> before first paint when it will
 * play; entrance animations wait for the curtain only in that case.
 */
export const INTRO_CLASS = "bw-intro";
export const INTRO_SEEN_KEY = "bw-intro-seen";
/** Stays on <html> after the curtain lifts, so CSS hero timings do not jump. */
export const INTRO_DELAY_CLASS = "bw-intro-delay";

export function introDelay() {
  if (typeof document === "undefined") return INTRO_DELAY;
  return document.documentElement.classList.contains(INTRO_CLASS) ? INTRO_DELAY : 0.1;
}

export const introScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("${INTRO_SEEN_KEY}")&&matchMedia("(min-width: 768px)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("${INTRO_CLASS}","${INTRO_DELAY_CLASS}")}}catch(e){}`;
