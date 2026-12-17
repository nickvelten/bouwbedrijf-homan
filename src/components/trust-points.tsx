import { Award, CalendarCheck, Hammer, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

// Sterke punten van Homan, compact. Gebruikt op landingspagina's zodat
// bezoekers uit advertenties direct zien waarom ze voor Homan kiezen.
const points = [
  { icon: Award, title: "Sinds 1982", text: "Ruim 40 jaar bouwen vanuit Enter" },
  { icon: Hammer, title: "35 eigen vakmensen", text: "Eigen timmerlieden en metselaars" },
  { icon: CalendarCheck, title: "Planning gehaald", text: "Heldere afspraken die we nakomen" },
  { icon: UserRound, title: "Persoonlijk", text: "Eén vast aanspreekpunt, korte lijnen" },
];

export function TrustPoints({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <ul
      className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-4", className)}
      aria-label="Waarom Bouwbedrijf Homan"
    >
      {points.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className={cn(
            "flex items-start gap-3 rounded-[20px] border p-5",
            dark ? "border-white/10 bg-white/5" : "border-foreground/10 bg-muted",
          )}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-semibold tracking-tight">{title}</span>
            <span className={cn("mt-0.5 block text-sm", dark ? "text-white/60" : "text-foreground/60")}>
              {text}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
