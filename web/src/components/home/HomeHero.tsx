"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { RevealText } from "@/components/ui/RevealText";
import { ArrowIcon, Eyebrow, PillLink } from "@/components/ui/Buttons";
import { home } from "@/lib/site";
import { studio } from "@/lib/projects";

/**
 * The opening statement. The logo is the client's own file (Drive, "BG logo",
 * December 2026), shown still beside the slogan. Nothing pins: the copy
 * settles in, then the page scrolls straight on to the services.
 */
export function HomeHero() {
  const titleId = useId();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-actions] > *", { y: 16, opacity: 0, duration: 0.8, ease: "reveal", stagger: 0.06, delay: 0.55 });
        gsap.from("[data-hero-intro]", { y: 16, opacity: 0, duration: 0.9, ease: "reveal", delay: 0.45 });
        gsap.from("[data-hero-logo]", { scale: 0.85, opacity: 0, duration: 1.6, ease: "reveal", delay: 0.2 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby={titleId} className="relative flex min-h-[min(100dvh,60rem)] flex-col">
      {/* Legibility: a soft pool of the page colour under the headline. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_85%,rgb(5_10_36/0.85),transparent_70%)]"
      />

      <div className="shell grid flex-1 content-end gap-y-3 pb-[clamp(2.5rem,8vh,6rem)] pt-[calc(var(--header-h)+0.25rem)] md:grid-cols-12 md:content-center md:gap-x-8 md:pt-[calc(var(--header-h)+3rem)]">
        {/* The logo beside the slogan; above it on phones. */}
        <div
          data-hero-logo
          className="relative w-[min(46vw,11.5rem)] md:order-last md:col-span-5 md:w-full md:max-w-[30rem] md:justify-self-end"
        >
          <Image
            src="/brand/logo-white.webp"
            alt="Branding Gate"
            width={864}
            height={731}
            priority
            sizes="(min-width: 768px) 30rem, 46vw"
            className="h-auto w-full"
          />
        </div>
        <div className="md:col-span-7 md:self-end">
          <Eyebrow>
            {home.eyebrow}. {studio.city}, since {studio.founded}.
          </Eyebrow>
          <RevealText as="h1" id={titleId} trigger="mount" delay={0.15} className="t-d1 mt-6 max-w-[12ch]">
            {home.headline}
          </RevealText>
          <div data-hero-intro className="t-body-l mt-6 max-w-[44ch] space-y-4 text-pretty text-muted">
            {home.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <div data-hero-actions className="flex flex-wrap items-center gap-3">
              <PillLink href="/portfolio">See the projects</PillLink>
              <PillLink href="/about" variant="ghost">
                About the studio
              </PillLink>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="#services"
                className="t-meta hidden items-center gap-2 rounded-full px-3 py-3 text-faint transition-colors duration-150 hover:text-fg lg:inline-flex"
              >
                Scroll
                <ArrowIcon direction="down" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
