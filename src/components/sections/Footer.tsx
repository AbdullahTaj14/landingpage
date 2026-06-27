"use client";

import { useEffect, useRef } from "react";
import { REGISTER } from "@/lib/constants";
import { PressableLink } from "@/components/physics/PressableLink";
import { gsap } from "@/lib/physics/scrollTrigger";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // The footer should feel like arriving somewhere, not just running out of
  // content — a warm light scrubs in precisely as the footer crosses into
  // view, tied to scroll position rather than auto-playing on mount.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            end: "top 30%",
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-border bg-ink py-16 text-cream/70">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-0 [background:radial-gradient(600px_circle_at_50%_0%,oklch(0.72_0.14_65/0.16),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-cream">
            <span className="grid h-8 w-8 place-items-center rounded-sm bg-accent text-ink font-display text-lg">
              L
            </span>
            <span className="font-display text-xl">Lawctopus Law School</span>
          </div>
          <p className="mt-4 max-w-sm text-sm">
            Practical legal education. 20,000+ students taught across courses with an average rating of 93.2/100.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-cream">Course</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#about" className="hover:text-accent">
                About
              </a>
            </li>
            <li>
              <a href="#curriculum" className="hover:text-accent">
                Curriculum
              </a>
            </li>
            <li>
              <a href="#faculty" className="hover:text-accent">
                Faculty
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-accent">
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-cream">Support</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>support@lawctopus.com</li>
            <li>courses@lawctopus.com</li>
            <li>Money-back guarantee</li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-cream">Get started</div>
          <PressableLink
            href={REGISTER}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink"
          >
            Register →
          </PressableLink>
        </div>
      </div>
      <div className="relative mx-auto mt-12 max-w-7xl border-t border-cream/10 px-6 pt-6 text-xs text-cream/40">
        © {new Date().getFullYear()} Lawctopus Law School. Content adapted from lawctopus.com.
      </div>
    </footer>
  );
}
