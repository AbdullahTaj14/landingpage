"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { useProximity } from "@/hooks/useProximity";

const items = [
  "Wadia Ghandy & Co.",
  "HSA Advocates",
  "Khaitan Legal Associates",
  "Trilegal",
  "Khaitan & Co.",
  "Shardul Amarchand Mangaldas",
  "Omnicom Media Group",
  "BookMyShow",
  "K Raheja Corp",
  "Walker Morris LLP",
  "Indian Kanoon",
  "Jurisphere",
];

function GlowName({ name }: { name: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useProximity(ref, { radius: 140, maxTilt: 0 });
  return <span ref={ref} className="glow-name">{name}</span>;
}

export function Marquee() {
  return (
    <section
      className="seam-top border-y border-border bg-secondary/50 py-6"
      style={{ "--seam-color": "var(--ink)" } as CSSProperties}
    >
      <div className="mx-auto max-w-7xl px-6 text-center">
        <div className="mb-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">Faculty drawn from</div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-display text-lg text-ink/70">
          {items.map((i) => (
            <GlowName key={i} name={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
