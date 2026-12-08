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
// Spline throws while rendering if the scene can't be downloaded (offline,
// blocked, bad URL). Without this boundary that error takes down the whole page.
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
  /** The .splinecode URL from Spline: Export → Code → Next.js */
  scene: string;
  /** Short description for screen readers */
  label: string;
  className?: string;
}

/**
 * Fills whatever box its parent gives it. While the scene downloads it shows
 * a soft glow, then fades the 3D object in.
 */
export function SplineScene({ scene, label, className }: SplineSceneProps) {
  const [loaded, setLoaded] = useState(false);
  const appRef = useRef<Application | null>(null);

  const applyTheme = () => {
    const theme =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    appRef.current?.setBackgroundColor(BG[theme]);
  };

  useEffect(() => {
    // re-run whenever the theme toggle changes data-theme on <html>
    const observer = new MutationObserver(applyTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div
      role="img"
      aria-label={label}
      // pan-y lets people scroll the page with a finger on top of the canvas
      className={cn("relative h-full w-full touch-pan-y", className)}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute overflow-hidden inset-0 grid place-items-center transition-opacity duration-700 ",
          loaded && "opacity-0",
        )}
      >
        <span className="h-40 w-40 rounded-full bg-accent/30 blur-3xl motion-safe:animate-pulse md:h-64 md:w-64" />
      </div>

      <SceneBoundary>
        <div className="absolute inset-0 scale-[1.3]  ">
          <Spline
            scene={scene}
            onLoad={(app) => {
              appRef.current = app;
              applyTheme();
              setLoaded(true);
            }}
          />
        </div>
      </SceneBoundary>
    </div>
  );
}
