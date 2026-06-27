"use client";

import { useRef } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { useButtonPress } from "@/hooks/useButtonPress";

type PressableLinkProps = ComponentPropsWithoutRef<"a">;

// Drop-in replacement for motion.a CTAs: pointer-down compresses the
// surface (light recedes, inset shadow grows, the button settles a couple
// of px deeper) and release lets it resettle. No scale, no glow, no ripple.
export function PressableLink({ className = "", children, ...rest }: PressableLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  useButtonPress(ref);

  return (
    <a ref={ref} className={`pressable ${className}`} {...rest}>
      {children}
    </a>
  );
}
