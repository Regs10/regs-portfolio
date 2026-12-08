import { Container } from "@/components/layout/container";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ScrubLine } from "@/components/motion/scrub-line";
import { SectionHeading } from "@/components/motion/section-heading";
import { education, experience, type TimelineItem } from "@/lib/data";

function TimelineGroup({
  label,
  items,
}: {
  label: string;
  items: TimelineItem[];
}) {
  return (
    <div>
      <h3
        data-reveal
        className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </h3>
      <ul>
        {items.map((item) => (
          <li key={`${item.title}-${item.period}`} data-reveal>
            <ScrubLine />
            <div className="grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <p className="font-mono text-xs tabular-nums text-muted-foreground md:col-span-3 md:pt-2">
                {item.period}
              </p>
              <div className="md:col-span-9">
                <h4
                  className={
                    item.description
                      ? "text-3xl font-semibold tracking-tight md:text-4xl"
                      : "text-2xl font-semibold tracking-tight md:text-3xl"
                  }
                >
                  {item.title}
                </h4>
                {item.place && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.place}
                  </p>
                )}
                {item.description && (
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-12 border-t border-border py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="experience-title"
          index="02"
          label="Background"
          title="Experience."
        />
        <RevealGroup className="mt-12 space-y-16 md:mt-16" stagger={0.1}>
          <TimelineGroup label="Experience" items={experience} />
          <TimelineGroup label="Education" items={education} />
        </RevealGroup>
      </Container>
    </section>
  );
}
