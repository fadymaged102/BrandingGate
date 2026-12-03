"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteDetails } from "@/lib/projects";

/**
 * A website in a browser frame. The row of page names under it switches the
 * screen shown; the address bar opens the live site.
 */
export function SitePreview({ site, title }: { site: SiteDetails; title: string }) {
  const [screen, setScreen] = useState(0);

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-[clamp(10px,1.2vw,16px)] bg-navy-900 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] ring-1 ring-line-strong">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-fg/20" />
            <span className="size-2.5 rounded-full bg-fg/20" />
            <span className="size-2.5 rounded-full bg-fg/20" />
          </span>
          <a
            href={site.url}
            target="_blank"
            rel="noreferrer"
            className="t-meta mx-auto flex min-w-0 max-w-[24rem] flex-1 items-center justify-center truncate rounded-full bg-ink/70 px-4 py-1.5 text-muted transition-colors hover:text-fg"
          >
            {site.domain}
            <span className="sr-only"> (opens the live site in a new tab)</span>
          </a>
          <span aria-hidden className="w-[2.625rem]" />
        </div>
        <div className="relative aspect-[1600/737] bg-ink">
          {site.screens.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={i === screen ? s.alt : ""}
              aria-hidden={i !== screen}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover object-top transition-opacity duration-500 ease-ui"
              style={{ opacity: i === screen ? 1 : 0 }}
            />
          ))}
        </div>
      </div>

      <ul aria-label={`${title}: pages`} className="mt-4 flex flex-wrap gap-2">
        {site.screens.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              onClick={() => setScreen(i)}
              aria-pressed={i === screen}
              className="rounded-full px-4 py-2 text-[0.875rem] text-muted ring-1 ring-line-strong transition-[color,box-shadow,background-color] duration-150 ease-ui hover:text-fg hover:ring-gold aria-pressed:bg-fg aria-pressed:text-ink aria-pressed:ring-fg"
            >
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
