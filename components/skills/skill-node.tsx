"use client";

import type { CSSProperties } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { ease } from "@/lib/motion";
import type { Skill } from "./types";

export const nodeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease, delay: 0.4 + i * 0.08 },
  }),
};

interface SkillNodeProps {
  skill: Skill;
  x: number;
  y: number;
  index: number;
  shown: boolean;
  /** this star is hovered */
  active: boolean;
  /** this star is linked to the hovered one */
  related: boolean;
  /** something else is hovered and this star isn't part of it */
  dimmed: boolean;
  onHover: (name: string | null) => void;
}

export const SkillNode = ({
  skill,
  x,
  y,
  index,
  shown,
  active,
  related,
  dimmed,
  onHover,
}: SkillNodeProps) => {
  const lit = active || related;
  const ringStyle: CSSProperties = {
    borderColor: active ? skill.color : undefined,
    boxShadow: lit
      ? `0 0 0 6px color-mix(in srgb, ${skill.color} 16%, transparent), 0 0 26px color-mix(in srgb, ${skill.color} 45%, transparent)`
      : `0 0 18px color-mix(in srgb, ${skill.color} 14%, transparent)`,
  };

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <motion.div
        custom={index}
        variants={nodeVariants}
        initial="hidden"
        animate={shown ? "visible" : "hidden"}
      >
        <div
          tabIndex={0}
          onMouseEnter={() => onHover(skill.name)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(skill.name)}
          onBlur={() => onHover(null)}
          className={cn(
            "group flex cursor-default flex-col items-center gap-2 outline-none transition-opacity duration-300",
            dimmed && "opacity-30"
          )}
        >
          <motion.div
            whileHover={{ scale: 1.18 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="grid h-12 w-12 place-items-center rounded-full border border-foreground/15 bg-background transition-[box-shadow,border-color] duration-300 md:h-16 md:w-16"
            style={ringStyle}
          >
            <motion.svg
              viewBox="0 0 24 24"
              aria-hidden
              fill={skill.color}
              className="h-5 w-5 md:h-7 md:w-7"
              animate={active ? { rotate: -8 } : { rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
            >
              <path d={skill.path} />
            </motion.svg>
          </motion.div>
          <span
            className={cn(
              "whitespace-nowrap bg-background/85 px-1.5 text-[10px] font-medium tracking-wide text-foreground/60 transition-colors duration-300 md:text-xs",
              lit && "text-foreground"
            )}
          >
            {skill.name}
          </span>
        </div>
      </motion.div>
    </div>
  );
};
