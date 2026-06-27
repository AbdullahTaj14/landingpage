"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/physics/scrollTrigger";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

// Two soft, slow-drifting gradient blobs plus a static noise grain — for
// dark sections that would otherwise sit perfectly still. Absolutely
// positioned, so it never occupies a grid/flex track of its parent.
export function AmbientField() {
  const blobARef = useRef<HTMLDivElement>(null);
  const blobBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(blobARef.current, {
        xPercent: 12,
        yPercent: -8,
        duration: 14,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      gsap.to(blobBRef.current, {
        xPercent: -10,
        yPercent: 10,
        duration: 18,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.5,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <div ref={blobARef} className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div ref={blobBRef} className="absolute bottom-[8%] right-[10%] h-80 w-80 rounded-full bg-accent/[0.07] blur-3xl" />
      <div className="absolute inset-0 opacity-[0.025] [background-image:url('data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E')]" />
    </div>
  );
}
