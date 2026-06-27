"use client";

import { Surface } from "@/components/physics/Surface";

const blocks = [
  {
    t: "CV & LinkedIn",
    d: "Draft CVs with personal feedback that get noticed by legal recruiters. Build a standout LinkedIn profile reviewed live by experts.",
  },
  {
    t: "Cover Letters",
    d: "Draft cover letters for your dream internship or job — and get personalised feedback.",
  },
  {
    t: "Networking & Negotiation",
    d: "Finer nuances of networking with your cohort. Negotiation skills for salaries, freelance clients and M&A deals.",
  },
  {
    t: "Advanced Upwork & Fiverr",
    d: "Advanced tips and techniques for Upwork, plus how to use Fiverr — another major freelancing platform.",
  },
  {
    t: "Subject-Specific Freelancing",
    d: "Legal research, drafting, writing, trademark filing, copyright research, data protection, tech contracts and more.",
  },
  {
    t: "One-on-One Coaching",
    d: "Bi-monthly 30–45 min one-to-one career coaching with LLS founders and faculty.",
  },
];

export function CareerSupport() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Career Advancement Cell</div>
          <h2 className="mt-4 text-display text-5xl">22 live sessions on career skills.</h2>
        </div>
        <p className="text-lg text-muted-foreground">
          Plus exclusive WhatsApp groups for internships, jobs & freelancing opportunities. Profiles shared with
          partner organisations.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blocks.map((b, i) => (
          <Surface key={b.t} radius={240} maxTilt={5} className="rounded-xl border border-border bg-card p-8 shadow-soft">
            <div className="font-display text-4xl text-accent">{String(i + 1).padStart(2, "0")}</div>
            <h3 className="mt-4 text-xl">{b.t}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{b.d}</p>
          </Surface>
        ))}
      </div>
    </section>
  );
}
