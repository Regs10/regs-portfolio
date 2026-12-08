"use client";

import { gsap } from "@/lib/gsap";
import { useGsapScope } from "@/hooks/use-gsap-scope";

interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  /** seconds between each [data-reveal] child */
  stagger?: number;
  /** start distance in px */
  y?: number;
}

/**
 * Fades and lifts every descendant marked with `data-reveal`, one after the
 * other, when the group scrolls into view. Children can stay Server Components.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.12,
  y = 36,
}: RevealGroupProps) {
  const scope = useGsapScope<HTMLDivElement>((el) => {
    const items = el.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    gsap.from(items, {
      opacity: 0,
      y,
      duration: 1,
      ease: "power3.out",
      stagger,
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: el, start: "top 82%", once: true },
    });
  });

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
