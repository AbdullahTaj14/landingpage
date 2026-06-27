"use client";

import { useRef } from "react";
import { useLivingType } from "@/hooks/useLivingType";

export function About() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useLivingType(headingRef, { weightDelta: 0, trackingDelta: 0.01, radius: 380 });

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-accent">About the course</div>
          <h2 ref={headingRef} className="mt-4 text-display text-5xl">
            A complete package for those serious about advancing.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Lawctopus Law School has launched a{" "}
            <strong className="text-foreground">
              6-month long online course on Mastering Contract Drafting and Freelancing
            </strong>
            , consisting of 54 live sessions led by industry experts.
          </p>
          <p>
            In the <strong className="text-foreground">first two months</strong>, you&apos;ll learn the fundamentals
            of drafting contracts — identifying contracts, reviewing and redrafting a sale deed all by yourself.
          </p>
          <p>
            The <strong className="text-foreground">next four months</strong> focus on specific contracts across
            real estate, intellectual property, and business agreements (NDAs, MSAs, Power of Attorney, Shareholders
            Agreements, Joint Ventures, e-contracts) with 7–8 live sessions each month.
          </p>
          <p>
            Monthly <strong className="text-foreground">freelancing and networking sessions</strong> teach you to
            build profiles on Upwork, Fiverr and LinkedIn, write winning proposals, and land your first client
            confidently.
          </p>
        </div>
      </div>
    </section>
  );
}
