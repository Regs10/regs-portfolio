"use client";

import { gsap } from "@/lib/gsap";
import { useGsapScope } from "@/hooks/use-gsap-scope";

// Thin bar at the top of the page that fills as you scroll
export function ScrollProgress() {
  const scope = useGsapScope<HTMLDivElement>((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      }
    );
  });

  return (
    <div
      ref={scope}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-foreground"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
