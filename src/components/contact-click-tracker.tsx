"use client";

import { useEffect } from "react";

// Meet klikken op telefoonnummers en e-mailadressen, sitebreed. Pusht een
// `contact_click`-event naar de dataLayer zodat GTM bellen/mailen als
// (micro)conversie kan meten, zonder per link iets te hoeven instellen.
export function ContactClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const method = href.startsWith("tel:") ? "telefoon" : href.startsWith("mailto:") ? "email" : null;
      if (!method) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "contact_click",
        contact_method: method,
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
