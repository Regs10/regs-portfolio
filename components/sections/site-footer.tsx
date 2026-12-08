import { Container } from "@/components/layout/container";
import { siteConfig } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {siteConfig.name}</p>

        <a href="#home" className="transition-colors hover:text-foreground">
          Back to top ↑
        </a>
      </Container>
    </footer>
  );
}
