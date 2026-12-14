"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The visitor's current year. The server render uses a fixed fallback and the
 * browser swaps in the real year, so the copyright and "years in practice"
 * figures never go stale.
 */
export function useCurrentYear(fallback = 2026) {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );
}
