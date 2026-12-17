import { Check } from "lucide-react";
import { LeadForm } from "@/components/lead-form";

// Donker aanvraagblok met kort formulier. id="aanvraag" zodat knoppen
// bovenaan de pagina er direct naartoe kunnen springen.
export function LeadSection({
  context,
  title,
  accent,
  intro,
  defaultWens,
}: {
  context: string;
  title: string;
  accent: string;
  intro: string;
  defaultWens?: "gesprek" | "bouwkostengesprek";
}) {
  return (
    <section id="aanvraag" className="scroll-mt-24 px-3 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 overflow-hidden rounded-[32px] bg-foreground px-6 py-12 text-white sm:rounded-[40px] sm:px-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-20">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
              Plan een gesprek
            </p>
            <h2 className="font-display mt-6 text-4xl leading-[1.02] tracking-tight sm:text-5xl">
              {title}
              <br />
              <span className="text-[var(--accent)]">{accent}</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">{intro}</p>
            <ul className="mt-8 space-y-3">
              {[
                "Kennismakingsgesprek: je plannen, kavel en mogelijkheden",
                "Bouwkostengesprek: wat jouw woning ongeveer gaat kosten",
                "Altijd vrijblijvend en persoonlijk",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-white/60">
              Liever bellen?{" "}
              <a
                href="tel:0547381035"
                className="font-medium text-white underline underline-offset-4"
              >
                0547 38 10 35
              </a>
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadForm context={context} defaultWens={defaultWens} />
          </div>
        </div>
      </div>
    </section>
  );
}
