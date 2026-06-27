"use client";

import { Surface } from "@/components/physics/Surface";

const reasons = [
  { n: "01", t: "24 essential agreements", d: "Hands-on guidance across 54 live training sessions led by industry experts." },
  { n: "02", t: "4 deep practice areas", d: "Real Estate, IPR, General Corporate, and International Contracts." },
  { n: "03", t: "Top-rated Upwork mentor", d: "Direct opportunities on Upwork and confidence to handle your first client." },
  { n: "04", t: "10 contracts in portfolio", d: "Draft 10 contracts with personalised feedback — use them in your Upwork portfolio." },
  { n: "05", t: "Save 4 years of career", d: "Learn in 6 months what a lawyer learns in 4–5 years of practice." },
  { n: "06", t: "Lifetime access", d: "Recorded lectures, reading resources, drafts, and recordings of live sessions." },
];

export function WhyJoin() {
  return (
    <section className="bg-secondary/40 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Why join</div>
          <h2 className="mt-4 text-display text-5xl">Six reasons this is different.</h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-border md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <Surface key={r.n} radius={240} maxTilt={6} className="relative bg-card p-10 text-foreground">
              <div className="font-display text-5xl text-accent">{r.n}</div>
              <h3 className="mt-6 text-2xl">{r.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
            </Surface>
          ))}
        </div>
      </div>
    </section>
  );
}
