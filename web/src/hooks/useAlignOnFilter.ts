"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { jumpTo, useLenis } from "@/components/SmoothScroll";

/**
 * A filter picked from a sticky bar starts its results at the top: the first
 * item sits just under the bar. Without this, a reader deep in a long list is
 * left wherever the shorter one ends, often the footer. Call the returned
 * `request` when the user picks a filter; the jump runs once the new list is
 * laid out. Nothing moves when the first items are already on screen.
 */
export function useAlignOnFilter(
  list: RefObject<HTMLElement | null>,
  bar: RefObject<HTMLElement | null>,
  value: unknown,
) {
  const lenis = useLenis();
  const pending = useRef(false);

  useLayoutEffect(() => {
    if (!pending.current || !list.current || !bar.current) return;
    pending.current = false;
    const top = list.current.getBoundingClientRect().top + window.scrollY;
    // Moving up brings the header back, and the bar sits under it.
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) * 16 || 72;
    const target = Math.max(0, top - (headerH + 12 + bar.current.getBoundingClientRect().height + 16));
    const y = window.scrollY;
    // Only move when the first items are out of view: scrolled past them, or still below the fold.
    if (y > target || top - y > window.innerHeight * 0.8) jumpTo(lenis, target);
  }, [value, list, bar, lenis]);

  return () => {
    pending.current = true;
  };
}
