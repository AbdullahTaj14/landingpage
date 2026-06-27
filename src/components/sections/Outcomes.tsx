"use client";

import { Surface } from "@/components/physics/Surface";

const outcomes = [
  "Ace law firm internships and land freelance opportunities",
  "Earn additional income through contract drafting skills (0–4 yrs lawyers)",
  "Network better and generate income",
  "Become fluent on freelancing platforms — Upwork, Fiverr, LinkedIn",
  "Negotiate confidently — salary, M&A, apartment, competitions",
  "Save 3–4 years of legal career — learn it in 6 months",
  "Draft international agreements: arbitration rules, governing laws",
  "Master website T&Cs, Privacy Policies, e-commerce drafting",
  "Become expert in 24+ in-demand agreements in India",
  "Build strong profiles on Upwork, Fiverr, LinkedIn",
  "Write winning proposals that land projects",
  "Create standout CVs and cover letters",
];

export function Outcomes() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Outcomes</div>
          <h2 className="mt-4 text-display text-5xl">How this course transforms your career.</h2>
        </div>
        <p className="text-lg text-muted-foreground">
          For law students, young lawyers, academicians and freelancing enthusiasts who want to ship real work.
        </p>
      </div>
      <div className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
        {outcomes.map((o, i) => (
          <Surface key={i} radius={160} maxTilt={2} className="flex gap-4 border-b border-border pb-5">
            <span className="font-display text-xl text-accent">→</span>
            <p className="text-foreground">{o}</p>
          </Surface>
        ))}
      </div>
    </section>
  );
}
