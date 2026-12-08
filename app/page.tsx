import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { SkillsConstellation } from "@/components/ui/skills-constellation";

export default function Home() {
  return (
    <>
      <main id="main">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsConstellation />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
