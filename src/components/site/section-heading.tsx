import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      <p className="inline-flex items-center justify-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-gold/90">
        <span className="h-px w-7 bg-gradient-to-r from-transparent to-gold/60" />
        {eyebrow}
        <span className="h-px w-7 bg-gradient-to-l from-transparent to-gold/60" />
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[1.02] text-cream sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
