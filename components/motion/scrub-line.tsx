"use client";

import { gsap } from "@/lib/gsap";
import { useGsapScope } from "@/hooks/use-gsap-scope";
import { cn } from "@/lib/utils";

// A hairline that draws itself left to right as you scroll past it
export function ScrubLine({ className }: { className?: string }) {
  const scope = useGsapScope<HTMLDivElement>((el) => {
    const fill = el.firstElementChild;
    if (!fill) return;

    gsap.fromTo(
      fill,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          end: "top 55%",
          scrub: true,
        },
      }
    );
  });

  return (
    <div
      ref={scope}
      aria-hidden
      className={cn("h-px w-full bg-border", className)}
    >
      <div
        className="h-full origin-left bg-foreground"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
