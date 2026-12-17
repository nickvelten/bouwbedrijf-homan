// Meetbare formulieren voor Google Ads / GA4 via Google Tag Manager.
//
// Na een geslaagde inzending pushen we één `generate_lead`-event naar de
// dataLayer. In GTM kan daarop een conversietag vuren, met de parameters
// hieronder als filter (bijv. alleen project_type "nieuwbouw" als conversie
// tellen). Er gaan bewust geen persoonsgegevens (naam, e-mail, telefoon) mee.

type LeadEvent = {
  /** Welk formulier: "aanvraag" (kort formulier) of "contact". */
  form_id: "aanvraag" | "contact";
  /** Pagina of context, bijv. "landhuis", "bouwkosten", "contact". */
  form_context: string;
  /** "gesprek" of "bouwkostengesprek" (kort formulier), anders de gekozen situatie. */
  lead_type?: string;
  /** "nieuwbouw" of "verbouw". */
  project_type?: string;
  /** "ja", "in-optie" of "nee". */
  bouwgrond?: string;
  /** Hoe kent de aanvrager Homan. */
  lead_source?: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackLead(params: LeadEvent) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "generate_lead", ...params });
}
