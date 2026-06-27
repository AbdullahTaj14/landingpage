"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/physics/scrollTrigger";
import { initPointerField } from "@/lib/physics/pointer";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";

export function SmoothScroll() {
  useEffect(() => {
    const stopPointerField = initPointerField();

    if (prefersReducedMotion()) {
      return () => {
        stopPointerField();
      };
    }

    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onFontsReady = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(onFontsReady);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      stopPointerField();
    };
  }, []);

  return null;
}
