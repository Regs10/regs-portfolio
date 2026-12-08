"use client";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MinimalistHero } from "@/components/ui/minimalist-hero";
import { useGsapScope } from "@/hooks/use-gsap-scope";
import { navLinks, siteConfig } from "@/lib/data";
import { gsap } from "@/lib/gsap";
import { Github, Linkedin, Mail } from "lucide-react";

// Your Spline scene (Spline → Export → Code → copy the .splinecode URL)
const HERO_SCENE =
  "https://prod.spline.design/iZCnDM8B17AmzR8P/scene.splinecode";

// Client component: the hero takes icon components as props,
// which can't be passed down from a Server Component.
const socialLinks = [
  { icon: Github, href: siteConfig.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
];

export const HeroSection = () => {
  // As you scroll away, the hero drifts up, shrinks slightly and fades out
  const scope = useGsapScope<HTMLElement>((el) => {
    const inner = el.querySelector("[data-hero-inner]");
    if (!inner) return;

    gsap.to(inner, {
      yPercent: -6,
      scale: 0.97,
      opacity: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <section id="home" ref={scope} aria-label="Introduction">
      <div data-hero-inner className="will-change-transform">
        <MinimalistHero
          logoText="Aayush Regmi"
          navLinks={navLinks}
          mainText="BCA graduate who enjoys learning how things work and turning ideas into real projects. Always exploring, experimenting, and finding better ways to build software."
          readMoreLink="#projects"
          sceneUrl={HERO_SCENE}
          sceneLabel="Interactive 3D object"
          overlayText={{ part1: "A", part2: "Developer" }}
          socialLinks={socialLinks}
          locationText={siteConfig.location}
          headerSlot={<ThemeToggle variant="inline" />}
        />
      </div>
    </section>
  );
};
