"use client";

import { Surface } from "@/components/physics/Surface";

const items: [string, string][] = [
  [
    "Live AI Sessions",
    "Regular 60–90 minute live sessions with Indian Kanoon (Prism) and Jurisphere — India's most credible AI-driven legal platforms.",
  ],
  [
    "4-Hour AI Workshop",
    "Recorded workshop on AI for legal research, argumentation & mooting, contract drafting, plus technology & ethics.",
  ],
  [
    "Prism Access",
    "1-month complimentary access to Indian Kanoon's AI tool, Prism — practice on real legal workflows.",
  ],
  [
    "Real Use Cases",
    "Demonstrations across research, drafting, litigation and analysis. Understand where AI can — and cannot — be used.",
  ],
];

export function AISection() {
  return (
    <section className="bg-secondary/40 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-accent">AI-Ready legal careers</div>
            <h2 className="mt-4 text-display text-5xl">AI is no longer optional for lawyers.</h2>
            <p className="mt-6 text-muted-foreground">
              Every LLS course includes four structured AI learning elements — designed to help learners use AI
              confidently in real legal work, responsibly and ethically.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {items.map(([t, d]) => (
              <Surface key={t} radius={200} maxTilt={5} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-xl">{t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{d}</p>
              </Surface>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
