"use client";

import { SplineScene } from "@/components/ui/spline-scene";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface MinimalistHeroProps {
  logoText: string;
  navLinks: { label: string; href: string }[];
  mainText: string;
  readMoreLink: string;
  /** .splinecode URL of the 3D scene */
  sceneUrl: string;
  /** screen-reader description of the 3D scene */
  sceneLabel: string;
  overlayText: {
    part1: string;
    part2: string;
  };
  socialLinks: { icon: LucideIcon; href: string; label?: string }[];
  locationText: string;
  /** optional control rendered in the header, e.g. a theme switch */
  headerSlot?: React.ReactNode;
  className?: string;
}

const NavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    className="text-sm font-medium tracking-widest text-foreground/60 transition-colors hover:text-foreground"
  >
    {children}
  </a>
);

const SocialIcon = ({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label?: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="text-foreground/60 transition-colors hover:text-foreground"
  >
    <Icon className="h-5 w-5" />
  </a>
);

export const MinimalistHero = ({
  logoText,
  navLinks,
  mainText,
  readMoreLink,
  sceneUrl,
  sceneLabel,
  overlayText,
  socialLinks,
  locationText,
  headerSlot,
  className,
}: MinimalistHeroProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  // While the mobile menu is open: Escape closes it and the page can't scroll
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div
      className={cn(
        "relative flex min-h-svh w-full flex-col items-center justify-between overflow-hidden bg-background p-8 font-sans md:p-12",
        className,
      )}
    >
      {/* 3D scene: full-hero background */}
      <div className="absolute inset-0 z-0">
        <SplineScene scene={sceneUrl} label={sceneLabel} />
      </div>
      {/* Header */}
      <header className="pointer-events-none z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xl font-bold tracking-wider"
        >
          {logoText}
        </motion.div>
        <div className="pointer-events-auto flex items-center gap-4 lg:gap-8">
          <nav
            aria-label="Primary"
            className="hidden items-center space-x-6 md:flex lg:space-x-8"
          >
            {navLinks.map((link) => (
              <NavLink key={link.label} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          {headerSlot}
          <motion.button
            type="button"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setMenuOpen(true)}
            className="flex flex-col gap-1.5 p-2 md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
          >
            <span className="block h-0.5 w-6 bg-foreground"></span>
            <span className="block h-0.5 w-6 bg-foreground"></span>
            <span className="block h-0.5 w-5 bg-foreground"></span>
          </motion.button>
        </div>
      </header>
      {/* Main content: headline and intro, in front of the 3D background */}
      <div className="pointer-events-none relative z-10 grid w-full max-w-7xl flex-grow grid-cols-1 items-center gap-8 py-8 md:grid-cols-12 md:gap-6 md:py-0">
        {/* Text. pointer-events-none lets the mouse reach the 3D scene if the
            two ever overlap; the link turns them back on. */}
        <div className="pointer-events-none relative z-10 flex flex-col items-center gap-8 text-center md:col-span-6 md:items-start md:text-left lg:col-span-5">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-6xl font-extrabold leading-[0.9] tracking-tighter text-foreground sm:text-7xl md:text-8xl lg:text-9xl"
          >
            {overlayText.part1}
            <br />
            {overlayText.part2}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-foreground/80 md:mx-0">
              {mainText}
            </p>
            <a
              href={readMoreLink}
              className="pointer-events-auto mt-4 inline-block text-sm font-medium text-foreground underline decoration-from-font"
            >
              Read More
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer Elements */}
      <footer className="pointer-events-none z-30 flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="pointer-events-auto flex items-center space-x-4"
        >
          {socialLinks.map((link, index) => (
            <SocialIcon
              key={link.label ?? index}
              href={link.href}
              icon={link.icon}
              label={link.label}
            />
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="text-sm font-medium text-foreground/80"
        >
          {locationText}
        </motion.div>
      </footer>

      {/* Mobile menu. Rendered in a portal so it covers the whole screen
          even while the hero is being transformed by the scroll animation. */}
      {menuOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[65] flex flex-col bg-background p-8 font-sans"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold tracking-wider">
                {logoText}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="relative h-9 w-9 p-2"
              >
                <span className="absolute left-1/2 top-1/2 block h-0.5 w-6 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-foreground" />
                <span className="absolute left-1/2 top-1/2 block h-0.5 w-6 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-foreground" />
              </button>
            </div>
            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col justify-center gap-6"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-5xl font-extrabold tracking-tighter text-foreground transition-colors hover:text-foreground/60"
                >
                  {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                </a>
              ))}
            </nav>
            <p className="text-sm text-foreground/60">{locationText}</p>
          </div>,
          document.body,
        )}
    </div>
  );
};
