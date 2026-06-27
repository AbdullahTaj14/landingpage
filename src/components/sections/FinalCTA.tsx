"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import { REGISTER } from "@/lib/constants";
import { useLivingType } from "@/hooks/useLivingType";
import { PressableLink } from "@/components/physics/PressableLink";
import { AmbientField } from "@/components/physics/AmbientField";

export function FinalCTA() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useLivingType(headingRef, { weightDelta: 0, trackingDelta: 0.014, radius: 480 });

  return (
    <section
      className="seam-top relative overflow-hidden bg-hero py-32 text-cream"
      style={{ "--seam-color": "var(--background)" } as CSSProperties}
    >
      <AmbientField />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-accent">Now enrolling</div>
        <h2 ref={headingRef} className="mt-6 text-display text-6xl leading-[1.05] sm:text-7xl">
          Six months from now,
          <br />
          <em className="text-accent not-italic">you&apos;ll be drafting like an expert.</em>
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-cream/70">
          Limited cohort seats. Lifetime access. 100% money-back guarantee. Begin a career you&apos;ll be proud of.
        </p>
        <PressableLink
          href={REGISTER}
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-gold-gradient px-10 py-5 font-semibold text-ink shadow-elegant"
        >
          Register for ₹24,999 →
        </PressableLink>
      </div>
    </section>
  );
}
