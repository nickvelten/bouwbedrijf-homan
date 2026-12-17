"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { trackLead } from "@/lib/tracking";

// Kort aanvraagformulier voor landingspagina's (woningtypes, bouwkosten).
// Drie kwalificerende vragen geven direct zicht op de kwaliteit van de
// aanvraag; na verzenden gaat er een meetbaar event naar GTM.

type Option = { value: string; label: string };

const WENS: Option[] = [
  { value: "gesprek", label: "Kennismakingsgesprek" },
  { value: "bouwkostengesprek", label: "Bouwkostengesprek" },
];

const PROJECTTYPE: Option[] = [
  { value: "nieuwbouw", label: "Nieuwbouw" },
  { value: "verbouw", label: "Verbouw" },
];

const BOUWGROND: Option[] = [
  { value: "ja", label: "Ja" },
  { value: "in-optie", label: "In optie" },
  { value: "nee", label: "Nee, nog niet" },
];

const BRON: Option[] = [
  { value: "google", label: "Via Google" },
  { value: "social-media", label: "Via social media" },
  { value: "via-via", label: "Via familie, vrienden of buren" },
  { value: "eerdere-klant", label: "Eerder met Homan gebouwd" },
  { value: "project-gezien", label: "Bouwbord of project gezien" },
  { value: "anders", label: "Anders" },
];

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-2 h-14 w-full rounded-full border border-foreground/15 bg-background px-5 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10";

function PillGroup({
  name,
  legend,
  options,
  value,
  onChange,
  required,
}: {
  name: string;
  legend: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">
        {legend}
        {required && (
          <>
            {" "}
            <span aria-hidden="true">*</span>
            <span className="sr-only">verplicht</span>
          </>
        )}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const id = `${name}-${o.value}`;
          const checked = value === o.value;
          return (
            <div key={o.value}>
              <input
                type="radio"
                id={id}
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                required={required}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={cn(
                  "inline-flex h-11 cursor-pointer items-center rounded-full border px-5 text-sm font-medium transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-foreground/20",
                  checked
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/15 bg-background hover:border-foreground/30",
                )}
              >
                {o.label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

export function LeadForm({
  context,
  defaultWens = "gesprek",
  className,
}: {
  /** Pagina/context voor e-mail en meting, bijv. "Landhuis" of "Bouwkosten". */
  context: string;
  defaultWens?: "gesprek" | "bouwkostengesprek";
  className?: string;
}) {
  const [wens, setWens] = useState<string>(defaultWens);
  const [projecttype, setProjecttype] = useState("nieuwbouw");
  const [bouwgrond, setBouwgrond] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const startedAtRef = useRef(0);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      successRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get("email") ?? "").trim();
    const telefoon = String(fd.get("telefoon") ?? "").trim();
    const naam = String(fd.get("naam") ?? "").trim();

    if (!naam) {
      setStatus("error");
      setErrorMessage("Vul je naam in.");
      return;
    }
    if (!email && !telefoon) {
      setStatus("error");
      setErrorMessage("Vul je e-mailadres of telefoonnummer in, dan nemen we contact op.");
      return;
    }

    const data = {
      ...Object.fromEntries(fd.entries()),
      formulier: "aanvraag",
      pagina: context,
      t: startedAtRef.current,
    };

    setStatus("sending");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Versturen mislukt. Probeer het later opnieuw.");
      }
      trackLead({
        form_id: "aanvraag",
        form_context: context.toLowerCase(),
        lead_type: wens,
        project_type: projecttype,
        bouwgrond: bouwgrond || undefined,
        lead_source: String(fd.get("bron") ?? "") || undefined,
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Versturen mislukt. Probeer het later opnieuw.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={cn(
          "rounded-[28px] bg-background p-8 text-foreground outline-none sm:p-10",
          className,
        )}
      >
        <h3 className="text-2xl font-bold tracking-tight">Bedankt, we hebben je aanvraag.</h3>
        <p className="mt-3 leading-relaxed text-foreground/70">
          We nemen meestal binnen één werkdag persoonlijk contact met je op om een
          moment te plannen. Liever direct schakelen? Bel{" "}
          <a href="tel:0547381035" className="font-medium underline underline-offset-4">
            0547 38 10 35
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "space-y-7 rounded-[28px] bg-background p-6 text-foreground sm:p-10",
        className,
      )}
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="lead-company">Bedrijf (niet invullen)</label>
        <input id="lead-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <PillGroup
        name="wens"
        legend="Waar kunnen we je mee helpen?"
        options={WENS}
        value={wens}
        onChange={setWens}
      />
      <PillGroup
        name="projecttype"
        legend="Gaat het om nieuwbouw of verbouw?"
        options={PROJECTTYPE}
        value={projecttype}
        onChange={setProjecttype}
      />
      <PillGroup
        name="bouwgrond"
        legend="Heb je al bouwgrond?"
        options={BOUWGROND}
        value={bouwgrond}
        onChange={setBouwgrond}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="lead-naam" className="text-sm font-medium">
            Naam <span aria-hidden="true">*</span>
            <span className="sr-only">verplicht</span>
          </label>
          <input
            id="lead-naam"
            name="naam"
            autoComplete="name"
            placeholder="Je naam"
            required
            aria-required="true"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lead-telefoon" className="text-sm font-medium">
            Telefoon
          </label>
          <input
            id="lead-telefoon"
            name="telefoon"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="06 12 34 56 78"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lead-email" className="text-sm font-medium">
            E-mail
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="je@email.nl"
            className={inputClass}
          />
        </div>
        <p className="-mt-1 text-xs text-foreground/50 sm:col-span-2">
          Telefoon of e-mail is genoeg.
        </p>
        <div className="sm:col-span-2">
          <label htmlFor="lead-bron" className="text-sm font-medium">
            Hoe ken je Homan?
          </label>
          <select
            id="lead-bron"
            name="bron"
            defaultValue=""
            className={cn(inputClass, "appearance-none bg-[length:16px] bg-[right_1.25rem_center] bg-no-repeat pr-12")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2318272d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Maak een keuze</option>
            {BRON.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="lead-bericht" className="text-sm font-medium">
            Iets toevoegen? <span className="font-normal text-foreground/50">(optioneel)</span>
          </label>
          <textarea
            id="lead-bericht"
            name="bericht"
            rows={3}
            placeholder="Bijvoorbeeld de plaats van je kavel of je gewenste planning"
            className="mt-2 min-h-[110px] w-full rounded-3xl border border-foreground/15 bg-background px-5 py-4 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10"
          />
        </div>
      </div>

      <p
        aria-live="polite"
        aria-atomic="true"
        className={status === "error" ? "text-sm font-medium text-red-700" : "sr-only"}
      >
        {status === "error" ? errorMessage : ""}
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-3 rounded-full bg-foreground py-3 pl-7 pr-3 text-base font-medium text-background transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>
            {status === "sending"
              ? "Versturen..."
              : wens === "bouwkostengesprek"
                ? "Plan een bouwkostengesprek"
                : "Plan een gesprek"}
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white transition-transform group-hover:translate-x-0.5">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </span>
        </button>
        <p className="text-sm text-foreground/60">Vrijblijvend. We reageren meestal binnen één werkdag.</p>
      </div>
    </form>
  );
}
