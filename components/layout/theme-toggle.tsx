"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* storage can be blocked; the theme still changes for this visit */
  }
}

interface ThemeToggleProps {
  /**
   * "inline": sits in the hero header.
   * "floating": fixed bottom-right, fades in once you scroll past the hero
   * (so it never collides with the hero's own corner content).
   */
  variant?: "inline" | "floating";
}

// Both icons are always rendered; CSS (`dark:`) decides which one shows.
// That keeps server and client markup identical, so no hydration mismatch.
export function ThemeToggle({ variant = "floating" }: ThemeToggleProps) {
  const floating = variant === "floating";
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    if (!floating) return;
    const hero = document.getElementById("home");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.intersectionRatio > 0.6),
      { threshold: [0, 0.6, 1] }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [floating]);

  const hidden = floating && heroInView;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : 0}
      className={cn(
        "grid place-items-center rounded-full border text-foreground transition-all duration-300",
        floating
          ? "fixed bottom-5 right-5 z-50 h-11 w-11 border-border bg-background/80 backdrop-blur hover:scale-110 active:scale-95 md:bottom-8 md:right-8"
          : "h-9 w-9 border-foreground/15 text-foreground/70 hover:border-foreground/40 hover:text-foreground",
        hidden && "pointer-events-none translate-y-4 opacity-0"
      )}
    >
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden />
      <Moon className="h-5 w-5 dark:hidden" aria-hidden />
    </button>
  );
}
