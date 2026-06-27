"use client";

import { useEffect, useRef } from "react";
import { REGISTER } from "@/lib/constants";
import { Surface } from "@/components/physics/Surface";
import { PressableLink } from "@/components/physics/PressableLink";
import { gsap } from "@/lib/physics/scrollTrigger";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

const perks = [
  ["Completion Certificate", "Issued by Lawctopus Law School"],
  ["Merit Certificate", "For best-performing learners"],
  ["Free Webinars", "Contract drafting, lifecycle management"],
  ["Alumni Groups", "Exclusive opportunities & discounts"],
];

export function Pricing() {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(blobRef.current, {
        opacity: 1,
        scale: 1.08,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" className="bg-secondary/40 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Pricing</div>
          <h2 className="mt-4 text-display text-5xl">Choose your path.</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Surface radius={320} maxTilt={5} className="rounded-2xl border border-border bg-card p-10 shadow-soft">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Course A</div>
            <h3 className="mt-2 text-display text-3xl">2-Month Certificate</h3>
            <p className="mt-2 text-sm text-muted-foreground">Fundamentals of Contract Drafting and Negotiation</p>
            <div className="mt-8 font-display text-5xl">₹7,999</div>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              <li>· 8 live classes</li>
              <li>· 13 hours of live lectures</li>
              <li>· 202 pages reading modules</li>
              <li>· 2 assignments with feedback</li>
              <li>· Money-back guarantee</li>
            </ul>
            <PressableLink
              href="https://www.lawctopuslawschool.com/contract-drafting-negotiation/"
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex w-full items-center justify-center rounded-full border border-ink px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-cream"
            >
              Learn more
            </PressableLink>
          </Surface>

          <Surface radius={320} maxTilt={5} className="relative overflow-hidden rounded-2xl bg-ink p-10 text-cream shadow-elegant">
            <div
              ref={blobRef}
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 opacity-60 blur-3xl"
            />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="text-xs uppercase tracking-wider text-accent">Course B · Flagship</div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">Save 58%</span>
              </div>
              <h3 className="mt-2 text-display text-3xl">6-Month Expert Level</h3>
              <p className="mt-2 text-sm text-cream/70">Mastering Contract Drafting and Freelancing</p>
              <div className="mt-8 flex items-baseline gap-3">
                <span className="font-display text-5xl">₹24,999</span>
                <span className="text-cream/40 line-through">₹60,000</span>
              </div>
              <ul className="mt-8 space-y-3 text-sm text-cream/80">
                <li>· 54 live sessions · 85 hours of live lectures</li>
                <li>· 32+ hours of recorded lectures · 800 pages of reading</li>
                <li>· 17 assignments with personalised feedback</li>
                <li>· Freelancing on Upwork, Fiverr, LinkedIn</li>
                <li>· Career Advancement Cell + 1:1 coaching</li>
                <li>· AI for Lawyers module + Prism access</li>
                <li>· Lifetime access · LLS Alumni status</li>
                <li>· 100% money-back guarantee</li>
              </ul>
              <PressableLink
                href={REGISTER}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-semibold text-ink"
              >
                Register Now →
              </PressableLink>
            </div>
          </Surface>
        </div>

        <div className="mt-12 grid gap-4 rounded-2xl border border-border bg-card p-8 text-sm md:grid-cols-2 lg:grid-cols-4">
          {perks.map(([t, d]) => (
            <div key={t}>
              <div className="font-display text-lg text-accent">{t}</div>
              <div className="mt-1 text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
