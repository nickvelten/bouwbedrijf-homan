import { stappen } from "@/data/werkwijze";
import { cn } from "@/lib/utils";

/** Compacte weergave van het stappenplan (nummer, titel, korte regel). */
export function WerkwijzeSteps({ className }: { className?: string }) {
  return (
    <ol className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {stappen.map((s, i) => (
        <li
          key={s.title}
          className="rounded-[20px] border border-foreground/10 bg-muted p-5"
        >
          <span className="font-mono text-xs text-[var(--accent)]">
            Stap {i + 1}
          </span>
          <p className="mt-2 font-semibold tracking-tight">{s.title}</p>
          <p className="mt-1 text-sm text-foreground/60">{s.kort}</p>
        </li>
      ))}
    </ol>
  );
}
