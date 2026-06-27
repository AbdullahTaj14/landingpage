"use client";

import { Surface } from "@/components/physics/Surface";

const items = [
  "Drafting CVs that get noticed by legal recruiters",
  "Cover Letters that secure internships and jobs",
  "Building an excellent LinkedIn profile with live feedback",
  "Using Upwork — apply for opportunities, win clients",
  "Using Fiverr — apply for opportunities, win clients",
  "Freelancing in legal research, drafting & writing projects",
  "Effective networking with your cohort",
  "Negotiation for salary, freelance clients, M&A deals",
  "Freelancing in contract drafting and review",
];

export function Freelancing() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Freelancing module</div>
          <h2 className="mt-4 text-display text-5xl">Earn while you learn.</h2>
          <p className="mt-6 text-muted-foreground">
            CV drafting, cover letters, LinkedIn, Upwork, Fiverr, networking and negotiation — built into the course
            so you graduate with a portfolio, profile and pipeline.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((i, idx) => (
            <Surface key={idx} radius={170} maxTilt={3} className="rounded-lg border border-border bg-card p-5 text-sm shadow-soft">
              <span className="font-display text-lg text-accent">{String(idx + 1).padStart(2, "0")}</span>
              <p className="mt-2 text-foreground">{i}</p>
            </Surface>
          ))}
        </div>
      </div>
    </section>
  );
}
