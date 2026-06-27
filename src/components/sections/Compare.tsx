"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/physics/scrollTrigger";
import { damp } from "@/lib/physics/damp";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

const rows: [string, string, string][] = [
  ["Goal", "Begin to master contract drafting", "Become an expert + start earning as a freelancer"],
  ["Total Live Classes", "8", "55"],
  ["Price", "₹7,999", "₹24,999 (was ₹60,000)"],
  ["Duration", "2 Months", "6 Months"],
  ["Live Lectures", "Weekly", "Weekly for 2 months + 7–8/month for 4 months"],
  ["Time Commitment", "4–6 hrs/week", "5–7 hrs/week"],
  ["Assignments + Feedback", "2", "17 (10 drafting + 7 freelance, CV)"],
  ["Reading Modules", "202 pages", "800 pages"],
  ["Recorded Lectures", "8h 38m", "32h 3m"],
  ["Live Lectures Duration", "13 hours", "85 hours"],
  ["Negotiation Module", "Fundamentals", "Expert-level"],
  ["Freelancer Career Sessions", "No", "Yes"],
  ["Networking Sessions", "No", "Yes"],
  ["Money-Back Guarantee", "Yes", "Yes"],
  ["Discussion Forum", "Yes", "Yes"],
  ["Learning Manager", "Yes", "Yes"],
  ["LLS Alumni Status", "Yes", "Yes"],
];

export function Compare() {
  const tableRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);

  // A thin beam of light tracks the cursor's vertical position down the
  // table instead of each row tilting individually — tilting a row under
  // perspective would clip against the table's own borders.
  useEffect(() => {
    const table = tableRef.current;
    const scan = scanRef.current;
    if (!table || !scan || prefersReducedMotion()) return;

    let targetY = 0;
    let currentY = 0;
    let active = false;

    const onMove = (e: PointerEvent) => {
      const rect = table.getBoundingClientRect();
      targetY = e.clientY - rect.top;
      if (!active) {
        active = true;
        scan.style.opacity = "1";
      }
    };
    const onLeave = () => {
      active = false;
      scan.style.opacity = "0";
    };

    table.addEventListener("pointermove", onMove);
    table.addEventListener("pointerleave", onLeave);

    const tick = (_time: number, deltaTime: number) => {
      if (!active) return;
      const dt = Math.max(deltaTime, 1) / 1000;
      currentY = damp(currentY, targetY, 12, dt);
      scan.style.transform = `translateY(${currentY.toFixed(1)}px)`;
    };
    gsap.ticker.add(tick);

    return () => {
      table.removeEventListener("pointermove", onMove);
      table.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-12 max-w-2xl">
        <div className="text-xs uppercase tracking-[0.25em] text-accent">Comparison</div>
        <h2 className="mt-4 text-display text-5xl">Two paths. One destination.</h2>
      </div>
      <div ref={tableRef} className="relative overflow-hidden rounded-2xl border border-border">
        <div
          ref={scanRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-12 h-24 opacity-0 [background:linear-gradient(to_bottom,transparent,oklch(0.72_0.14_65/0.10),transparent)]"
        />
        <div className="grid grid-cols-[1.2fr_1fr_1.3fr] bg-ink text-cream">
          <div className="p-6 text-xs uppercase tracking-wider text-cream/60">Feature</div>
          <div className="p-6">
            <div className="text-xs uppercase tracking-wider text-cream/60">Course A</div>
            <div className="mt-1 font-display text-xl">2-Month Certificate</div>
          </div>
          <div className="border-l border-cream/10 bg-accent/10 p-6">
            <div className="text-xs uppercase tracking-wider text-accent">Course B · Recommended</div>
            <div className="mt-1 font-display text-xl text-cream">6-Month Expert</div>
          </div>
        </div>
        {rows.map(([k, a, b], i) => (
          <div key={k} className={`grid grid-cols-[1.2fr_1fr_1.3fr] text-sm ${i % 2 ? "bg-secondary/40" : "bg-card"}`}>
            <div className="p-5 font-medium">{k}</div>
            <div className="p-5 text-muted-foreground">{a}</div>
            <div className="border-l border-border bg-accent/5 p-5 text-foreground">{b}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
