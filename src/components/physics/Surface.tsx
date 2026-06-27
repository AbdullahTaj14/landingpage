"use client";

import { useRef } from "react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { useSurfacePhysics } from "@/hooks/useSurfacePhysics";

type SurfaceProps = {
  /** "div" | "article" | "li" | "aside" — kept loose to satisfy JSX's tag-union typing */
  as?: ElementType;
  radius?: number;
  maxTilt?: number;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<"div">, "className" | "children">;

// Drop-in replacement for motion.div + whileHover across every card-grid
// section: the cursor leans the card toward it before touching (--tilt-x/y),
// a soft highlight travels under the pointer (--spot-x/y via .surface-sheen),
// and a second shadow layer fades in by proximity — all opacity/transform
// driven, never a blur-radius animation.
export function Surface({ as: Tag = "div", radius, maxTilt, className = "", children, ...rest }: SurfaceProps) {
  const ref = useRef<HTMLElement>(null);
  useSurfacePhysics(ref, { radius, maxTilt });

  return (
    <Tag ref={ref} className={`surface ${className}`} {...rest}>
      <span className="surface-sheen" aria-hidden="true" />
      {children}
    </Tag>
  );
}
