import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

// Reviews van particuliere opdrachtgevers, statisch (geen slider) zodat ze
// op landingspagina's direct leesbaar zijn.
const PARTICULIER = ["Milou Otten", "Michiel Fidan", "Fam. van Otten"];

export function ReviewCards({ className }: { className?: string }) {
  const items = PARTICULIER.map((name) =>
    testimonials.find((t) => t.author === name),
  ).filter((t) => t !== undefined);

  return (
    <div className={cn("grid gap-4 lg:grid-cols-3", className)}>
      {items.map((t) => (
        <figure
          key={t.author}
          className="flex h-full flex-col justify-between rounded-[24px] border border-foreground/10 bg-muted p-6 sm:p-8"
        >
          <div>
            <Quote className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
            <blockquote className="mt-4 leading-relaxed text-foreground/80">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          </div>
          <figcaption className="mt-6 border-t border-foreground/10 pt-4 text-sm font-semibold tracking-tight">
            {t.author}
            <span className="block font-normal text-foreground/50">
              Bouwde een woning met Homan
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
