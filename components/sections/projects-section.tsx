import { Container } from "@/components/layout/container";
import { RevealGroup } from "@/components/motion/reveal-group";
import { SectionHeading } from "@/components/motion/section-heading";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-12 border-t border-border py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="projects-title"
          index="01"
          label="Selected work"
          title="Projects."
        />
        <RevealGroup className="mt-12 md:mt-16" stagger={0.15}>
          <ProjectShowcase projects={projects} />
        </RevealGroup>
      </Container>
    </section>
  );
}
