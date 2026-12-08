import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { RevealGroup } from "@/components/motion/reveal-group";
import { SectionHeading } from "@/components/motion/section-heading";
import { CopyEmail } from "@/components/contact/copy-email";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/data";

const links = [
  { title: "LinkedIn", description: "Career history", href: siteConfig.linkedin },
  { title: "GitHub", description: "Personal repositories", href: siteConfig.github },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-12 border-t border-border py-24 md:py-32"
    >
      <Container>
        <SectionHeading
          id="contact-title"
          index="04"
          label="Contact"
          title={["Let's build", "something."]}
          size="xl"
        />

        <RevealGroup className="mt-16 grid items-start gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="flex flex-col gap-12 lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              Got a project, a role or a question? Email is the quickest way to
              reach me, or leave a message here and I&apos;ll get back to you.
            </p>

            <div className="flex flex-col gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Email
              </p>
              <CopyEmail email={siteConfig.email} />
            </div>

            <ul className="divide-y divide-border border-y border-border">
              {links.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-6 py-6"
                  >
                    <span>
                      <span className="block text-2xl font-semibold tracking-tight md:text-3xl">
                        {link.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {link.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1.5 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="lg:col-span-7">
            <ContactForm />
          </div>
        </RevealGroup>
      </Container>
    </section>
  );
}
