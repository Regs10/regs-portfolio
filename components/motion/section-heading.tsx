"use client";

import { gsap } from "@/lib/gsap";
import { useGsapScope } from "@/hooks/use-gsap-scope";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  /** small number in the eyebrow, e.g. "01" */
  index: string;
  /** small label in the eyebrow, e.g. "Selected work" */
  label: string;
  /** big title. Pass an array to control line breaks. */
  title: string | string[];
  size?: "md" | "xl";
  className?: string;
}

const sizeClasses = {
  md: "text-5xl leading-[0.95] tracking-tighter md:text-7xl lg:text-8xl",
  xl: "text-[clamp(3rem,12.5vw,10rem)] leading-[0.9] tracking-[-0.055em]",
};

/**
 * Small eyebrow + big title. On scroll the eyebrow fades in, the rule draws
 * across, and each word slides up out of a mask.
 */
export function SectionHeading({
  id,
  index,
  label,
  title,
  size = "md",
  className,
}: SectionHeadingProps) {
  const lines = Array.isArray(title) ? title : [title];
  const plainTitle = lines.join(" ");

  const scope = useGsapScope<HTMLDivElement>((el) => {
    const eyebrow = el.querySelectorAll("[data-eyebrow]");
    const rule = el.querySelector("[data-rule]");
    const words = el.querySelectorAll("[data-word]");
    const dot = el.querySelector("[data-dot]");

    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });

    tl.from(eyebrow, {
      opacity: 0,
      y: 12,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.08,
    });
    if (rule) {
      tl.from(
        rule,
        {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.inOut",
        },
        0
      );
    }
    tl.from(
      words,
      { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.07 },
      0.1
    );
    if (dot) {
      tl.from(
        dot,
        { scale: 0, duration: 0.6, ease: "back.out(3)" },
        ">-0.35"
      );
    }
  });

  return (
    <div ref={scope} className={cn("flex flex-col gap-6 md:gap-8", className)}>
      <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span data-eyebrow className="text-foreground">
          {index}
        </span>
        <span data-eyebrow>{label}</span>
        <span data-rule aria-hidden className="h-px flex-1 bg-border" />
      </div>

      <h2
        id={id}
        aria-label={plainTitle}
        className={cn("font-extrabold text-foreground", sizeClasses[size])}
      >
        {lines.map((line, lineIndex) => {
          const isLastLine = lineIndex === lines.length - 1;
          const hasDot = isLastLine && line.endsWith(".");
          const words = (hasDot ? line.slice(0, -1) : line).split(" ");

          return (
            <span key={`${line}-${lineIndex}`} aria-hidden className="block">
              {words.map((word, wordIndex) => {
                const isLastWord = wordIndex === words.length - 1;
                return (
                  <span
                    key={`${word}-${wordIndex}`}
                    className="-mb-[0.15em] -mt-[0.08em] mr-[0.2em] inline-block overflow-hidden pb-[0.15em] pt-[0.08em] align-bottom last:mr-0"
                  >
                    <span data-word className="inline-block will-change-transform">
                      {word}
                      {hasDot && isLastWord && (
                        <span
                          data-dot
                          className="ml-[0.06em] inline-block h-[0.19em] w-[0.19em] bg-accent"
                        />
                      )}
                    </span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </h2>
    </div>
  );
}
