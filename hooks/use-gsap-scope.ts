import {
  useEffect,
  useLayoutEffect,
  useRef,
  type DependencyList,
} from "react";
import { gsap } from "@/lib/gsap";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Runs GSAP / ScrollTrigger setup against one root element.
 *
 * - Everything created inside `setup` is registered with gsap.matchMedia,
 *   so `mm.revert()` on cleanup kills every tween, timeline and ScrollTrigger
 *   (works with React strict mode and route changes).
 * - Animations only run when the visitor has not asked for reduced motion.
 */
export function useGsapScope<T extends HTMLElement = HTMLDivElement>(
  setup: (el: T) => void,
  deps: DependencyList = []
) {
  const ref = useRef<T>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia(el);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setup(el);
    });

    return () => mm.revert();
  }, deps);

  return ref;
}
