"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Pause state, shared by the backdrop and every pause control.       */
/* ------------------------------------------------------------------ */

const MotionContext = createContext<{ paused: boolean; toggle: () => void }>({
  paused: false,
  toggle: () => {},
});

export const useSiteMotion = () => useContext(MotionContext);

export function SiteMotion({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return <MotionContext value={{ paused, toggle: () => setPaused((p) => !p) }}>{children}</MotionContext>;
}

/* ------------------------------------------------------------------ */
/* The backdrop                                                        */
/* ------------------------------------------------------------------ */

/** Stage Beams, as in design-sketches.pdf: left edge (%), resting angle, sway offset. */
const BEAMS = [
  { x: 18, r: -14, delay: -3 },
  { x: 40, r: -4, delay: -14 },
  { x: 62, r: 7, delay: -8 },
  { x: 85, r: 17, delay: -19 },
];

/**
 * The site's backdrop, behind every page (design-sketches.pdf): Navy Haze
 * (option C) everywhere, Stage Beams (option B) on the Projects page. CSS
 * only; the page accent (atmosphere.ts) still tints the layer above. The
 * header's pause control stops the drift; reduced motion holds it still.
 */
export function Backdrop() {
  const pathname = usePathname();
  const { paused } = useSiteMotion();
  const beams = pathname === "/portfolio";

  return (
    <div aria-hidden data-paused={paused} className={`backdrop ${beams ? "beams" : ""}`}>
      {beams ? (
        <>
          {BEAMS.map((b, i) => (
            <span
              key={b.x}
              className="beam"
              style={
                {
                  left: `${b.x}%`,
                  "--beam-r": `${b.r}deg`,
                  "--beam-a": i % 2 ? 0.13 : 0.1,
                  animationDelay: `${b.delay}s`,
                } as CSSProperties
              }
            />
          ))}
          <div className="beam-floor" />
        </>
      ) : (
        <div className="haze" />
      )}
      <div className="grain" />
    </div>
  );
}
