// One shared IntersectionObserver for the whole site instead of one per
// card (~70 interactive elements). rootMargin activates elements slightly
// before they enter the viewport so the physics doesn't "pop in".
type VisibilityCallback = (visible: boolean) => void;

let observer: IntersectionObserver | null = null;
const registry = new Map<Element, VisibilityCallback>();

function ensureObserver(): IntersectionObserver | null {
  if (observer) return observer;
  if (typeof window === "undefined") return null;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        registry.get(entry.target)?.(entry.isIntersecting);
      }
    },
    { rootMargin: "20% 0px", threshold: 0 }
  );
  return observer;
}

export function observeVisibility(el: Element, callback: VisibilityCallback): () => void {
  const obs = ensureObserver();
  if (!obs) return () => {};
  registry.set(el, callback);
  obs.observe(el);
  return () => {
    registry.delete(el);
    obs.unobserve(el);
  };
}
