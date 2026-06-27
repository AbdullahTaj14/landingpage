"use client";

import { useEffect, useRef } from "react";
import { REGISTER } from "@/lib/constants";
import { useLivingType } from "@/hooks/useLivingType";
import { Surface } from "@/components/physics/Surface";
import { PressableLink } from "@/components/physics/PressableLink";
import { gsap } from "@/lib/physics/scrollTrigger";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

const stats: [string, string][] = [
  ["20,000+", "Students taught"],
  ["93.2/100", "Average rating"],
  ["85 hrs", "Live lectures"],
  ["100%", "Money-back"],
];

const snapshot: [string, string][] = [
  ["Duration", "6 Months"],
  ["Format", "Live · Online"],
  ["Live Sessions", "54"],
  ["Recorded Lectures", "32h 3m"],
  ["Reading Modules", "800 pages"],
  ["Assignments", "17 (with feedback)"],
  ["Agreements Drafted", "24+"],
  ["Certificate", "Yes"],
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLivingType(headingRef, { weightDelta: 0, trackingDelta: 0.014, radius: 520 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(gridRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-hero text-cream">
      <div
        ref={gridRef}
        className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(var(--cream)_1px,transparent_1px),linear-gradient(90deg,var(--cream)_1px,transparent_1px)] [background-size:64px_64px]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-[1.3fr_1fr] lg:py-32">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cream/20 bg-cream/5 px-4 py-1.5 text-xs uppercase tracking-[0.18em]">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            6-Month Live Expert Course · Now Enrolling
          </div>

          <h1 ref={headingRef} className="text-display text-5xl leading-[1.02] sm:text-6xl lg:text-[5.5rem]">
            Mastering
            <br />
            <em className="text-accent not-italic">Contract Drafting</em>
            <br />
            <span className="italic text-cream/80">&amp; Freelancing.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/70">
            54 live sessions led by industry experts. Draft 24+ complex agreements — from NDAs and SaaS to
            international contracts — and learn to earn through Upwork, Fiverr and LinkedIn.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <PressableLink
              href={REGISTER}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-4 text-sm font-semibold text-ink shadow-elegant"
            >
              Enroll for ₹24,999
              <span className="text-base">→</span>
            </PressableLink>
            <PressableLink
              href="#curriculum"
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-4 text-sm text-cream"
            >
              View Curriculum
            </PressableLink>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm text-cream/60">
            {stats.map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-3xl text-accent">{n}</div>
                <div className="mt-1 uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <Surface as="aside" radius={340} maxTilt={5} className="relative rounded-2xl border border-cream/15 bg-cream/[0.03] p-8 backdrop-blur-sm shadow-elegant">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-2xl text-cream">Course Snapshot</span>
            <span className="rounded-full bg-accent/20 px-3 py-1 text-xs uppercase tracking-wider text-accent">
              Live
            </span>
          </div>
          <dl className="mt-8 space-y-5 text-sm">
            {snapshot.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between border-b border-cream/10 pb-3">
                <dt className="text-cream/60">{k}</dt>
                <dd className="font-medium text-cream">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 rounded-xl bg-cream/5 p-5">
            <div className="text-xs uppercase tracking-wider text-cream/60">Course Fee</div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-4xl text-cream">₹24,999</span>
              <span className="text-cream/40 line-through">₹60,000</span>
            </div>
            <div className="mt-1 text-xs text-accent">Save 58% · Limited cohort seats</div>
          </div>
        </Surface>
      </div>
    </section>
  );
}
