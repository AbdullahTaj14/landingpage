"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "@/lib/physics/scrollTrigger";
import { getPointer } from "@/lib/physics/pointer";
import { observeVisibility } from "@/lib/physics/visibility";
import { damp } from "@/lib/physics/damp";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

type LivingTypeOptions = {
  /** px from the heading's center where the reaction fades to nothing */
  radius?: number;
  /** added to font-variation-settings("wght") at the cursor's closest point */
  weightDelta?: number;
  /** em, tightened (negative) as the cursor nears */
  trackingDelta?: number;
};

// A heading reacts to the cursor as one rigid block — weight and tracking
// breathe, a faint 3D tilt suggests perspective — never split into
// per-letter spans, which is the cliché this is deliberately avoiding.
export function useLivingType<T extends HTMLElement>(ref: RefObject<T | null>, options: LivingTypeOptions = {}) {
  const { radius = 460, weightDelta = 120, trackingDelta = 0.012 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let visible = false;
    let rect = el.getBoundingClientRect();
    const current = { weight: 0, tiltX: 0, tiltY: 0 };

    const invalidateRect = () => {
      rect = el.getBoundingClientRect();
    };
    let resizeTimer: number;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(invalidateRect, 120);
    };
    window.addEventListener("resize", onResize);

    const stopObserving = observeVisibility(el, (isVisible) => {
      visible = isVisible;
      if (isVisible) invalidateRect();
    });

    const tick = (_time: number, deltaTime: number) => {
      if (!visible) return;
      const dt = Math.max(deltaTime, 1) / 1000;
      const pointer = getPointer();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const distance = Math.hypot(dx, dy);
      const target = Math.max(0, 1 - distance / radius);

      current.weight = damp(current.weight, target, 5, dt);
      current.tiltX = damp(current.tiltX, -(dy / radius) * 2.2 * target, 5, dt);
      current.tiltY = damp(current.tiltY, (dx / radius) * 2.2 * target, 5, dt);

      el.style.setProperty("font-variation-settings", `"wght" ${400 + weightDelta * current.weight}`);
      el.style.setProperty("letter-spacing", `${-trackingDelta * current.weight}em`);
      el.style.setProperty(
        "transform",
        `perspective(1400px) rotateX(${current.tiltX.toFixed(3)}deg) rotateY(${current.tiltY.toFixed(3)}deg)`
      );
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      stopObserving();
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [ref, radius, weightDelta, trackingDelta]);
}
