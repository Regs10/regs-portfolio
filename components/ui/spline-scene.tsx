"use client";

import { cn } from "@/lib/utils";
import type { Application } from "@splinetool/runtime";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

// Browser-only and split into its own chunk: the 3D runtime is large, so it
// must not block the first paint or run during server rendering.
const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

const BG = { light: "#ffffff", dark: "#0a0a0a" };

// Spline throws while rendering if the scene can't be downloaded.
// Without this boundary that error takes down the whole page.
class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

interface SplineSceneProps {
  scene: string;
  label: string;
  className?: string;
}

export function SplineScene({ scene, label, className }: SplineSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false); // desktop + page settled
  const [inView, setInView] = useState(true);

  const applyTheme = () => {
    const theme =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    appRef.current?.setBackgroundColor(BG[theme]);
  };

  // Follow the theme toggle
  useEffect(() => {
    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Only load on larger screens, shortly after the page is up
  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    const id = window.setTimeout(() => setReady(true), 800);
    return () => window.clearTimeout(id);
  }, []);

  // Unmount the scene while off screen so it stops using the GPU
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          appRef.current = null;
          setLoaded(false);
        }
      },
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={label}
      className={cn("relative h-full w-full touch-pan-y", className)}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 grid place-items-center overflow-hidden transition-opacity duration-700",
          loaded && "opacity-0",
        )}
      >
        <span className="h-40 w-40 rounded-full bg-accent/30 blur-3xl motion-safe:animate-pulse md:h-64 md:w-64" />
        {ready && (
          <span className="absolute bottom-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Loading 3D
          </span>
        )}
      </div>

      {ready && inView && (
        <SceneBoundary>
          <div className="absolute inset-0 scale-[1.3]">
            <Spline
              scene={scene}
              htmlContentMode="none"
              onLoad={(app) => {
                appRef.current = app;
                applyTheme();
                setLoaded(true);
              }}
              className={cn(
                "h-full w-full transition-opacity duration-1000 [&_canvas]:touch-pan-y",
                loaded ? "opacity-100" : "opacity-0",
              )}
            />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
