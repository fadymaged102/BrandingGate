"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarCog, Clapperboard, Code, Gift, Megaphone, Store, type LucideIcon } from "lucide-react";
import { useId, useRef, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { services, servicesCopy } from "@/lib/site";
import { portfolioHref } from "@/lib/projects";

/** Icon and resting tilt per card. Fixed, so the row renders the same every time. */
const CARDS: Record<string, { icon: LucideIcon; tilt: number }> = {
  events: { icon: CalendarCog, tilt: -1.6 },
  media: { icon: Clapperboard, tilt: 1.2 },
  digital: { icon: Megaphone, tilt: -0.8 },
  "3d": { icon: Store, tilt: 1.6 },
  giveaways: { icon: Gift, tilt: -1.8 },
  web: { icon: Code, tilt: 1 },
};

/**
 * The six services as cards (website-card.png): a navy frame around a lit
 * blue panel holding the icon, number and name. They rise in one after
 * another; on hover or focus a card straightens, lifts and lights up (see
 * .service-card in globals.css). Each opens its part of the Projects page.
 */
export function Services() {
  const titleId = useId();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The entrance runs on the list item, so it never fights the card's own CSS transform.
        gsap.from("[data-card-slot]", {
          y: 60,
          scale: 0.94,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.4)",
          stagger: 0.08,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "[data-cards]", start: "top 80%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" aria-labelledby={titleId} className="shell scroll-mt-24 py-24 md:py-36">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <h2 id={titleId} className="t-d2 md:col-span-7">
          Services
        </h2>
        <p className="max-w-[44ch] text-muted md:col-span-5 md:justify-self-end">{servicesCopy.body}</p>
      </div>

      <ol
        data-cards
        className="mx-auto mt-12 grid max-w-[34rem] grid-cols-2 gap-[clamp(0.875rem,1.6vw,1.5rem)] md:mt-16 md:max-w-[48rem] md:grid-cols-3 xl:max-w-none xl:grid-cols-6"
      >
        {services.map((s, i) => {
          const { icon: Icon, tilt } = CARDS[s.id];
          return (
            <li key={s.id} data-card-slot className="[container-type:inline-size]">
              <Link
                href={portfolioHref(s.id)}
                aria-label={`${s.title}: see the project`}
                className="service-card flex aspect-square flex-col rounded-[8cqi] p-[6.5cqi] text-fg"
                style={{ "--tilt": `${tilt}deg` } as CSSProperties}
              >
                <span className="service-card-panel flex flex-1 flex-col justify-between rounded-[6cqi] p-[5.5cqi]">
                  <span className="flex items-start justify-between">
                    <Icon aria-hidden className="service-card-icon size-[11cqi]" strokeWidth={1.6} />
                    <span className="font-display text-[max(0.75rem,7cqi)] font-semibold leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="font-display text-[9cqi] font-bold uppercase leading-[1.05] tracking-[-0.01em]">
                    {s.title}
                  </span>
                </span>
                <span className="flex items-center justify-between px-[3cqi] pt-[5cqi] font-display text-[max(0.75rem,7cqi)] font-medium leading-none">
                  See the Project
                  <ArrowUpRight aria-hidden className="service-card-arrow size-[max(0.875rem,9cqi)]" strokeWidth={1.8} />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
