"use client";

import { useRef } from "react";
import { REGISTER } from "@/lib/constants";
import { PressableLink } from "@/components/physics/PressableLink";

const links: [string, string][] = [
  ["About", "#about"],
  ["Curriculum", "#curriculum"],
  ["Faculty", "#faculty"],
  ["Pricing", "#pricing"],
  ["FAQ", "#guarantee"],
];

export function Nav() {
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Hover on one link ripples a weight/attention wave through its
  // neighbors instead of animating an underline on just the one hovered.
  const ripple = (hoveredIndex: number | null) => {
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      if (hoveredIndex === null) {
        el.style.setProperty("--ripple", "0");
        el.style.setProperty("--dim", "0");
        return;
      }
      const distance = Math.abs(i - hoveredIndex);
      const falloff = Math.max(0, 1 - distance * 0.45);
      el.style.setProperty("--ripple", falloff.toFixed(2));
      el.style.setProperty("--dim", (1 - falloff).toFixed(2));
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-sm bg-ink text-cream font-display text-lg">L</span>
          <span className="font-display text-xl">
            Lawctopus<span className="text-accent">·</span>Law School
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" onPointerLeave={() => ripple(null)}>
          {links.map(([l, h], i) => (
            <a
              key={l}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              href={h}
              onPointerEnter={() => ripple(i)}
              className="nav-link text-sm text-muted-foreground transition hover:text-foreground"
            >
              {l}
            </a>
          ))}
        </nav>
        <PressableLink
          href={REGISTER}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream"
        >
          Register →
        </PressableLink>
      </div>
    </header>
  );
}
