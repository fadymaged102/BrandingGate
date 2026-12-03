"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useMedia";
import { RevealText } from "@/components/ui/RevealText";
import { ArrowIcon } from "@/components/ui/Buttons";
import { heroSlides, studio } from "@/lib/projects";

const INTERVAL = 6000;
const SWIPE = 48;

/**
 * The portfolio's opening: a slider of the studio's own event and stand
 * photos behind the headline. It advances on its own every few seconds and
 * can be stepped with the arrows, the dots, the keyboard or a swipe. It
 * stops while hovered or focused, when paused, and under reduced motion.
 */
export function Hero() {
  const titleId = useId();
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const count = heroSlides.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);
  const autoplay = playing && !held && !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const t = window.setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, INTERVAL);
    return () => window.clearTimeout(t);
  }, [autoplay, index, go]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-hero-poster]", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(e.clientY - start.y)) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      ref={root}
      aria-labelledby={titleId}
      className="relative isolate h-dvh min-h-[38rem] overflow-hidden"
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Highlights from our events and stands"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
        className="absolute inset-0 -z-20 touch-pan-y"
      >
        <div data-hero-poster className="absolute inset-0 will-change-transform">
          {heroSlides.map((s, i) => {
            const active = i === index;
            return (
              <div
                key={s.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                className="absolute inset-0 transition-opacity duration-[1200ms] ease-ui"
                style={{ opacity: active ? 1 : 0 }}
              >
                {s.orientation === "portrait" && (
                  <Image src={s.src} alt="" fill sizes="40vw" className="scale-110 object-cover opacity-50 blur-2xl" />
                )}
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className={`opacity-70 transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${
                    s.orientation === "portrait" ? "object-contain" : "object-cover"
                  } ${active ? "scale-100" : "scale-[1.06]"}`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Legibility: darken the bottom-left where the headline sits. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_75%_at_0%_100%,rgb(5_10_36/0.95),transparent_75%),linear-gradient(to_right,rgb(5_10_36/0.75),transparent_60%),linear-gradient(to_top,rgb(5_10_36/0.9),transparent_50%),linear-gradient(to_bottom,rgb(5_10_36/0.6),transparent_25%)]"
      />

      <div className="shell flex h-full flex-col justify-end pb-[clamp(2rem,6vh,5rem)]">
        <p className="t-meta flex items-center gap-3 text-muted">
          <span className="inline-block h-px w-8 bg-gold" aria-hidden />
          Portfolio. Cairo, since {studio.founded}.
        </p>
        <RevealText as="h1" id={titleId} trigger="mount" delay={0.15} className="t-d1 mt-6 max-w-[11ch]">
          {`${studio.events.toLocaleString("en-US")} events since ${studio.founded}.`}
        </RevealText>
        <p className="t-body-l mt-5 max-w-[30ch] text-muted">These are the ones we&rsquo;d show first.</p>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <a
            href="#work"
            className="inline-flex items-center gap-3 rounded-full bg-fg py-3 pl-6 pr-3 font-medium text-ink transition-transform duration-150 ease-ui active:scale-[0.97]"
          >
            See the projects
            <span className="grid size-8 place-items-center rounded-full bg-ink text-fg" aria-hidden>
              <ArrowIcon direction="down" />
            </span>
          </a>

          {/* Slider controls. Hovering or focusing them holds the slide. */}
          <div
            className="flex flex-col items-start gap-3 sm:items-end"
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
            }}
          >
            <div className="flex items-center gap-2">
              {!reduced && (
                <SliderButton
                  label={playing ? "Pause slideshow" : "Play slideshow"}
                  onClick={() => setPlaying((p) => !p)}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
                    {playing ? (
                      <path d="M3.5 1.5v9M8.5 1.5v9" stroke="currentColor" strokeWidth="1.6" />
                    ) : (
                      <path d="M3 1.5v9l7.5-4.5L3 1.5z" fill="currentColor" />
                    )}
                  </svg>
                </SliderButton>
              )}
              <SliderButton label="Previous slide" onClick={() => go(index - 1)}>
                <span className="rotate-180">
                  <ArrowIcon />
                </span>
              </SliderButton>
              <p className="t-meta w-16 text-center tabular-nums text-muted" aria-live={autoplay ? "off" : "polite"}>
                <span className="sr-only">Slide </span>
                {String(index + 1).padStart(2, "0")}
                <span aria-hidden> / </span>
                <span className="sr-only"> of </span>
                {String(count).padStart(2, "0")}
              </p>
              <SliderButton label="Next slide" onClick={() => go(index + 1)}>
                <ArrowIcon />
              </SliderButton>
            </div>
            <ul className="flex items-center" aria-label="Choose a slide">
              {heroSlides.map((s, i) => (
                <li key={s.src}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}`}
                    aria-current={i === index ? "true" : undefined}
                    className="group grid h-8 w-6 place-items-center"
                  >
                    <span
                      className={`block h-1 rounded-full transition-[width,background-color] duration-300 ease-ui ${
                        i === index ? "w-5 bg-gold" : "w-1.5 bg-fg/40 group-hover:bg-fg/80"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function SliderButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-[rgb(5_10_36/0.5)] text-fg ring-1 ring-line-strong backdrop-blur transition-[box-shadow,transform] duration-150 ease-ui hover:ring-gold active:scale-[0.94]"
    >
      {children}
    </button>
  );
}
