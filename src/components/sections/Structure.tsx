"use client";

import { Surface } from "@/components/physics/Surface";

const months: [string, string][] = [
  ["Month 1", "Drafting of Essential Clauses of a Contract"],
  ["Month 2", "Execution Formalities and Negotiation Skills"],
  ["Month 3", "International Agreements, Common Agreements & Advanced Negotiation"],
  ["Month 4", "Intellectual Property, Technology Agreements & Website Terms"],
  ["Month 5", "Real Estate Agreements"],
  ["Month 6", "Business and Commercial Agreements"],
];

export function Structure() {
  return (
    <section id="curriculum" className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-16 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.25em] text-accent">Structure</div>
        <h2 className="mt-4 text-display text-5xl">Six months, one trajectory.</h2>
        <p className="mt-4 text-muted-foreground">
          Begins with a live orientation session. Builds toward strong profiles, winning proposals, and mastery of
          networking and negotiation.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {months.map(([m, t], i) => (
          <Surface
            key={m}
            radius={260}
            maxTilt={6}
            className="relative overflow-hidden rounded-xl border border-border bg-card p-8 shadow-soft"
          >
            <div className="absolute right-6 top-6 font-display text-6xl text-accent/15">0{i + 1}</div>
            <div className="text-xs uppercase tracking-[0.2em] text-accent">{m}</div>
            <h3 className="mt-3 text-2xl leading-tight">{t}</h3>
          </Surface>
        ))}
      </div>
    </section>
  );
}
