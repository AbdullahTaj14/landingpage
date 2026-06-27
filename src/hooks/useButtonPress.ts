"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "@/lib/physics/scrollTrigger";
import { damp } from "@/lib/physics/damp";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

// Writes a single --press (0..1) custom property driven by pointer
// down/up — compression in, slightly slower release out. Consumers express
// the actual look (shadow/light-shift/translateY) in CSS; this hook never
// touches scale, per the brief's "no scale" rule for buttons.
export function useButtonPress<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let target = 0;
    let current = 0;

    const onDown = () => {
      target = 1;
    };
    const onUp = () => {
      target = 0;
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerleave", onUp);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    const tick = (_time: number, deltaTime: number) => {
      if (current === target && current === 0) return;
      const dt = Math.max(deltaTime, 1) / 1000;
      const lambda = target > current ? 18 : 6;
      const next = damp(current, target, lambda, dt);
      current = Math.abs(next - target) < 0.001 ? target : next;
      el.style.setProperty("--press", current.toFixed(4));
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerleave", onUp);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [ref]);
}
