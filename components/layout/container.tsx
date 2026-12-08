import { cn } from "@/lib/utils";

// Same side padding and max width as the hero, so every section's left edge lines up
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="px-8 md:px-12">
      <div className={cn("mx-auto w-full max-w-7xl", className)}>{children}</div>
    </div>
  );
}
