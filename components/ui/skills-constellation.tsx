"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";
import { defaultSkills } from "@/components/skills/data";
import { edges, positions } from "@/components/skills/constellation";
import { SkillNode } from "@/components/skills/skill-node";
import { SectionHeading } from "@/components/motion/section-heading";
import type { Skill } from "@/components/skills/types";

interface SkillsConstellationProps {
  subheading?: string;
  skills?: Skill[];
  className?: string;
}

// Tiny background stars. Positions are computed (not random) so server
// and client render the same thing.
const stars = Array.from({ length: 36 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 61 + 7) % 100,
  size: i % 3 === 0 ? 2 : 1,
  delay: (i % 9) * 0.45,
}));

const ACCENT = "#facc15"; // same yellow as the hero circle

export const SkillsConstellation = ({
  subheading = "Hover a star to see what connects.",
  skills = defaultSkills,
  className,
}: SkillsConstellationProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  const placed = skills.filter((s) => positions[s.name]);

  const isRelated = (name: string) =>
    hovered !== null &&
    edges.some(
      ([a, b]) =>
        (a === hovered && b === name) || (b === hovered && a === name)
    );

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className={cn(
        "relative w-full scroll-mt-12 overflow-hidden border-t border-border bg-background px-8 py-24 font-sans md:px-12 md:py-32",
        className
      )}
    >
      {/* Dot grid + warm glow, using the site's own colors */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--foreground) 14%, transparent) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionHeading
          id="skills-title"
          index="03"
          label="Toolkit"
          title="Skills."
        />
        <p className="mt-6 text-sm text-muted-foreground">{subheading}</p>

        {/* The constellation */}
        <div
          ref={ref}
          className="relative mt-10 h-[560px] w-full md:h-[640px]"
        >
          {/* Twinkling background stars */}
          {stars.map((s, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute rounded-full bg-foreground"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.size,
                height: s.size,
              }}
              initial={{ opacity: 0.15 }}
              animate={
                reduceMotion ? undefined : { opacity: [0.1, 0.5, 0.1] }
              }
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: s.delay,
              }}
            />
          ))}

          {/* Connecting lines */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full text-foreground/25"
          >
            {edges.map(([a, b], i) => {
              const pa = positions[a];
              const pb = positions[b];
              if (!pa || !pb) return null;
              const lit = hovered === a || hovered === b;
              return (
                <motion.line
                  key={`${a}-${b}`}
                  x1={`${pa.x}%`}
                  y1={`${pa.y}%`}
                  x2={`${pb.x}%`}
                  y2={`${pb.y}%`}
                  stroke="currentColor"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    shown
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 1,
                    ease,
                    delay: 0.2 + i * 0.07,
                  }}
                  style={{
                    stroke: lit ? ACCENT : undefined,
                    strokeWidth: lit ? 2 : 1,
                    strokeOpacity: hovered && !lit ? 0.35 : 1,
                    transition:
                      "stroke 0.3s, stroke-width 0.3s, stroke-opacity 0.3s",
                  }}
                />
              );
            })}
          </svg>

          {/* Skill stars */}
          {placed.map((skill, i) => {
            const { x, y } = positions[skill.name];
            const active = hovered === skill.name;
            const related = isRelated(skill.name);
            return (
              <SkillNode
                key={skill.name}
                skill={skill}
                x={x}
                y={y}
                index={i}
                shown={shown}
                active={active}
                related={related}
                dimmed={hovered !== null && !active && !related}
                onHover={setHovered}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
