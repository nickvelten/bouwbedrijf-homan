import { Phone } from "lucide-react";

// Vaste actiebalk onderin op mobiel, voor landingspagina's met een
// aanvraagformulier (#aanvraag). Op desktop verborgen.
export function MobileCtaBar({ label = "Plan een gesprek" }: { label?: string }) {
  return (
    <>
      <div className="h-20 lg:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground/10 bg-background/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur lg:hidden">
        <div className="flex gap-2">
          <a
            href="#aanvraag"
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background"
          >
            {label}
          </a>
          <a
            href="tel:0547381035"
            aria-label="Bel 0547 38 10 35"
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/20 px-5 text-sm font-medium"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Bel
          </a>
        </div>
      </div>
    </>
  );
}
