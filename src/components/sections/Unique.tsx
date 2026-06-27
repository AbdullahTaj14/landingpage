"use client";

import type { CSSProperties } from "react";
import { Surface } from "@/components/physics/Surface";
import { AmbientField } from "@/components/physics/AmbientField";

const items: [string, string][] = [
  ["First", "Well-researched, practical & detailed reading resources"],
  ["Second", "Weekly Live Sessions for the first 2 months"],
  ["Third", "7–8 Live Sessions per month for the next 4 months"],
  ["Fourth", "Learn drafting clauses and agreements first-hand with our Faculty"],
  ["Fifth", "Recorded lectures by Industry Experts"],
  ["Sixth", "Understanding International Contracts & Agreements"],
  ["Seventh", "Monthly Freelancing & Networking Sessions"],
  ["Eighth", "Practical Assignments on real-life scenarios — draft & get feedback on 9 agreements"],
  ["Ninth", "Detailed, individualised feedback on each of your drafts"],
];

export function Unique() {
  return (
    <section
      className="seam-top seam-bottom bg-ink py-28 text-cream"
      style={{ "--seam-color": "var(--background)", "--seam-color-bottom": "var(--background)" } as CSSProperties}
    >
      <AmbientField />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Nine unique elements</div>
          <h2 className="mt-4 text-display text-5xl">What&apos;s inside that you won&apos;t find elsewhere.</h2>
        </div>
        <div className="grid gap-px bg-cream/10 md:grid-cols-3">
          {items.map(([n, t]) => (
            <Surface key={n} radius={230} maxTilt={5} className="bg-ink p-8">
              <div className="font-display text-3xl italic text-accent">{n}.</div>
              <p className="mt-4 leading-relaxed text-cream/85">{t}</p>
            </Surface>
          ))}
        </div>
        <p className="mt-10 text-sm text-cream/60">
          Draft &amp; get feedback on: Sale Deed · Software Licensing Agreement · NDA · Return &amp; Refund Policy ·
          Trademark Licensing · Franchisee Agreement · Power of Attorney · Shareholders Agreement · Joint Venture
          Agreement.
        </p>
      </div>
    </section>
  );
}
