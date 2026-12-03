"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useMedia";

const LenisContext = createContext<Lenis | null>(null);

/** The active Lenis instance, or null when native scrolling is in use. */
export const useLenis = () => useContext(LenisContext);

/**
 * Jump the page to `top` at once. Through Lenis when it runs, so it drops any
 * glide in progress; otherwise through ScrollTrigger's setter, so its cached
 * position stays in step (a plain window.scrollTo leaves it stale, and the
 * next refresh would put the old position back).
 */
export function jumpTo(lenis: Lenis | null, top: number) {
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else ScrollTrigger.getScrollFunc(window)(top);
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;

    const instance = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      // Native touch scrolling feels right on phones; only smooth the wheel.
      syncTouch: false,
    });

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // Publishing an external instance to context; this is the sync point.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return (
    <LenisContext value={lenis}>
      {/* Reads the URL, so it suspends on request-time routes without holding back the page. */}
      <Suspense fallback={null}>
        <RouteScrollReset />
      </Suspense>
      {children}
    </LenisContext>
  );
}

/** A pause in wheel events this long (ms) marks the end of trackpad momentum. */
const MOMENTUM_GAP = 180;
/** Never hold the wheel longer than this (ms) after a page change. */
const MOMENTUM_MAX = 1500;

/**
 * On a new route: honour a #hash target, leave Back/Forward to the browser's
 * scroll restoration, otherwise start at the top. The jump goes through Lenis
 * when it is running: a plain window.scrollTo leaves Lenis gliding toward the
 * old page's position, and it scrolls straight back there. Trackpad momentum
 * from the old page is held back for a moment. ScrollTrigger then re-measures
 * once layout settles.
 */
function RouteScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  const fromHistory = useRef(false);
  const firstPath = useRef(true);
  // Timestamp of the latest wheel event, on any page.
  const lastWheel = useRef(-Infinity);
  // Read at route-change time; the instance arriving later must not rerun the reset.
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Route changes only; the Lenis instance arriving must not move the page.
  useEffect(() => {
    const isFirst = firstPath.current;
    firstPath.current = false;
    const restoring = fromHistory.current;
    fromHistory.current = false;

    const jump = (top: number) => jumpTo(lenisRef.current, top);

    // Stop any glide left over from the previous page straight away.
    if (!restoring && !isFirst) jump(0);

    // A trackpad keeps firing wheel events (momentum) for a second or so after
    // the fingers lift, and while the new page renders they queue up and land
    // on it all at once. Those belong to the page that was just left: swallow
    // wheel events until their stream pauses. Gaps are measured on the events'
    // own timestamps (when the trackpad produced them), not on arrival, so a
    // queued burst still reads as one stream. A fresh scroll goes through.
    let holding = !isFirst;
    const navTime = performance.now();
    const swallow = (e: WheelEvent) => {
      if (holding) {
        const gap = e.timeStamp - lastWheel.current;
        if (gap > MOMENTUM_GAP || e.timeStamp - navTime > MOMENTUM_MAX) holding = false;
      }
      lastWheel.current = e.timeStamp;
      if (!holding) return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("wheel", swallow, { capture: true, passive: false });

    const id = requestAnimationFrame(() => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const target = hash ? document.getElementById(hash) : null;
      if (target) {
        jump(target.getBoundingClientRect().top + window.scrollY - 16);
      } else if (!restoring && !isFirst) {
        jump(0);
      }
      ScrollTrigger.refresh();
    });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("wheel", swallow, { capture: true });
    };
  }, [pathname]);

  return null;
}
