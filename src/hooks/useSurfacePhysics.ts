"use client";

import type { RefObject } from "react";
import { useProximity } from "@/hooks/useProximity";
import { useButtonPress } from "@/hooks/useButtonPress";

type SurfacePhysicsOptions = {
  radius?: number;
  maxTilt?: number;
};

// Composes cursor-proximity lean/highlight with press-state compression —
// the full physical behavior behind <Surface>.
export function useSurfacePhysics<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: SurfacePhysicsOptions = {}
) {
  useProximity(ref, options);
  useButtonPress(ref);
}
