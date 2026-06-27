"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "@/lib/physics/scrollTrigger";
import { getPointer } from "@/lib/physics/pointer";
import { observeVisibility } from "@/lib/physics/visibility";
import { damp } from "@/lib/physics/damp";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

type ProximityOptions = {
  /** px from element center where influence reaches zero */
  radius?: number;
  /** max lean, in degrees, at the center of the influence radius */
  maxTilt?: number;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// Tracks distance from the shared pointer to this element and writes
// --proximity / --tilt-x / --tilt-y / --spot-x / --spot-y directly onto the
// element's style — no React state, no per-card observers (visibility comes
// from the one shared IntersectionObserver in lib/physics/visibility.ts).
export function useProximity<T extends HTMLElement>(ref: RefObject<T | null>, options: ProximityOptions = {}) {
  const { radius = 260, maxTilt = 8 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let visible = false;
    let rect = el.getBoundingClientRect();
    const current = { proximity: 0, tiltX: 0, tiltY: 0, spotX: 50, spotY: 50 };

    const invalidateRect = () => {
      rect = el.getBoundingClientRect();
    };

    let resizeTimer: number;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(invalidateRect, 120);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", invalidateRect);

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

      const targetProximity = clamp(1 - distance / radius, 0, 1);
      const targetTiltX = -(dy / radius) * maxTilt * targetProximity;
      const targetTiltY = (dx / radius) * maxTilt * targetProximity;
      const targetSpotX = rect.width ? clamp(((pointer.x - rect.left) / rect.width) * 100, 0, 100) : 50;
      const targetSpotY = rect.height ? clamp(((pointer.y - rect.top) / rect.height) * 100, 0, 100) : 50;

      current.proximity = damp(current.proximity, targetProximity, 6, dt);
      current.tiltX = damp(current.tiltX, targetTiltX, 6, dt);
      current.tiltY = damp(current.tiltY, targetTiltY, 6, dt);
      current.spotX = damp(current.spotX, targetSpotX, 10, dt);
      current.spotY = damp(current.spotY, targetSpotY, 10, dt);

      el.style.setProperty("--proximity", current.proximity.toFixed(4));
      el.style.setProperty("--tilt-x", `${current.tiltX.toFixed(3)}deg`);
      el.style.setProperty("--tilt-y", `${current.tiltY.toFixed(3)}deg`);
      el.style.setProperty("--spot-x", `${current.spotX.toFixed(2)}%`);
      el.style.setProperty("--spot-y", `${current.spotY.toFixed(2)}%`);
      el.style.willChange = current.proximity > 0.01 ? "transform" : "auto";
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      stopObserving();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", invalidateRect);
      window.clearTimeout(resizeTimer);
      el.style.willChange = "auto";
    };
  }, [ref, radius, maxTilt]);
}
