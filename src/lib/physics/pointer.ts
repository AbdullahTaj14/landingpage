import { gsap } from "@/lib/physics/scrollTrigger";

type PointerState = {
  x: number;
  y: number;
  nx: number;
  ny: number;
  vx: number;
  vy: number;
};

const state: PointerState = { x: 0, y: 0, nx: 0.5, ny: 0.5, vx: 0, vy: 0 };

let lastX = 0;
let lastY = 0;
let initialized = false;

function handleMove(e: PointerEvent) {
  state.x = e.clientX;
  state.y = e.clientY;
}

function tick(_time: number, deltaTime: number) {
  const dt = Math.max(deltaTime, 1) / 1000;
  state.vx = (state.x - lastX) / dt;
  state.vy = (state.y - lastY) / dt;
  lastX = state.x;
  lastY = state.y;
  state.nx = window.innerWidth ? state.x / window.innerWidth : 0.5;
  state.ny = window.innerHeight ? state.y / window.innerHeight : 0.5;

  const root = document.documentElement;
  root.style.setProperty("--pointer-x", state.nx.toFixed(4));
  root.style.setProperty("--pointer-y", state.ny.toFixed(4));
  root.style.setProperty("--pointer-x-px", `${state.x}px`);
  root.style.setProperty("--pointer-y-px", `${state.y}px`);
}

// Single shared rAF (via gsap.ticker) + single pointermove listener for the
// whole site. Returns a teardown function. Module-level `initialized` guard
// makes this safe across React Strict Mode's mount->cleanup->mount dance.
export function initPointerField(): () => void {
  if (initialized || typeof window === "undefined") return () => {};
  initialized = true;
  lastX = window.innerWidth / 2;
  lastY = window.innerHeight / 2;
  state.x = lastX;
  state.y = lastY;

  window.addEventListener("pointermove", handleMove, { passive: true });
  gsap.ticker.add(tick);

  return () => {
    window.removeEventListener("pointermove", handleMove);
    gsap.ticker.remove(tick);
    initialized = false;
  };
}

export function getPointer(): Readonly<PointerState> {
  return state;
}
