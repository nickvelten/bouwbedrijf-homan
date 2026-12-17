import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { HeroBeeldmerk } from "@/components/hero-beeldmerk";
import { TrustPoints } from "@/components/trust-points";
import { LeadSection } from "@/components/lead-section";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { woningtypes } from "@/data/woningtypes";

const BASE = "https://www.bouwbedrijfhoman.nl";

export const metadata: Metadata = {
  title: "Wat kost een woning bouwen? Bouwkosten uitgelegd",
  description:
    "Wat kost een landhuis, schuurwoning, villa of herenhuis bouwen? Lees wat de bouwkosten bepaalt, welke kosten erbij komen en wat je bij Bouwbedrijf Homan voor je geld krijgt.",
  alternates: { canonical: `${BASE}/bouwkosten` },
  openGraph: {
    title: "Wat kost een woning bouwen? Bouwkosten uitgelegd",
    description:
      "Wat de bouwkosten van een vrijstaande woning bepaalt, welke kosten erbij komen en hoe je snel een realistisch beeld krijgt.",
    images: ["/images/projecten/landhuis-te-gorssel/01.jpg"],
  },
};

const factoren = [
  {
    title: "Formaat en indeling",
    text: "Het aantal vierkante meters en de inhoud zijn de basis. Een vide, grote overspanningen of een kelder vragen meer constructie en dus meer budget.",
  },
  {
    title: "Materialen en afwerking",
    text: "Een rieten kap, ambachtelijk metselwerk met rollagen of veel glas geven karakter, en hebben hun prijs. Het afwerkingsniveau binnen telt net zo goed mee.",
  },
  {
    title: "Bijgebouwen",
    text: "Een koetshuis, schuur, kapschuur of garage in dezelfde stijl maakt het erf compleet. Reken die mee vanaf het eerste plan, dan klopt het geheel ook financieel.",
  },
  {
    title: "Installaties en duurzaamheid",
    text: "Nieuwbouw moet voldoen aan de BENG-eisen. De keuze voor warmtepomp, ventilatie, vloerverwarming en zonnepanelen bepaalt mee wat je investeert en wat je later bespaart.",
  },
  {
    title: "De kavel",
    text: "Bodem, fundering, bereikbaarheid en de ligging van nutsaansluitingen verschillen per kavel. Een korte blik op de grond voorkomt verrassingen later.",
  },
  {
    title: "Bouwen in het buitengebied",
    text: "Het omgevingsplan en welstand bepalen wat er mag. Daar horen eisen bij voor bijvoorbeeld landschappelijke inpassing. Wij kennen die trajecten en nemen ze je uit handen.",
  },
];

const bijkomend = [
  "De kavel of bouwgrond, inclusief notaris en overdrachtsbelasting",
  "Architect en constructeur, als je die zelf inschakelt",
  "Leges voor de omgevingsvergunning",
  "Aansluitingen op water, elektra en riolering",
  "Keuken, sanitair en vloeren, afhankelijk van wat je in de bouwsom laat opnemen",
  "Tuin en erfinrichting",
  "Financieringskosten en bouwrente tijdens de bouw",
];

const perType: Record<string, string> = {
  landhuis:
    "Formaat, een rieten of pannen kap en eventuele bijgebouwen zoals een koetshuis bepalen de prijs. In het buitengebied komen vergunning en landschappelijke inpassing erbij.",
  schuurwoning:
    "De eenvoudige hoofdvorm is efficiënt te bouwen. De kosten zitten vooral in de grote overspanningen, het glas en de gevelmaterialen zoals zwart hout of riet.",
  villa:
    "Volledig maatwerk: ontwerp, detaillering en het afwerkingsniveau maken het verschil. Daarom maken we de kosten al in het voortraject inzichtelijk.",
  herenhuis:
    "De gevel is het visitekaartje. Rijk metselwerk met rollagen en hanekammen vraagt vakmanschap en tijd, en dat zie je terug in de begroting.",
};

const faq = [
  {
    q: "Wat kost een woning bouwen per vierkante meter?",
    a: "Een prijs per vierkante meter zegt bij maatwerk weinig: twee woningen van hetzelfde formaat kunnen sterk verschillen door materialen, kap, installaties en de kavel. In een bouwkostengesprek rekenen we met jouw wensen, zodat je een indicatie krijgt die echt bij je plan past.",
  },
  {
    q: "Wat is een bouwkostengesprek?",
    a: "Een vrijblijvend gesprek waarin we je wensen, de kavel en je budget doornemen. Je krijgt een eerlijk beeld van wat jouw woning ongeveer gaat kosten en waar de grootste kostenposten zitten, voordat je geld uitgeeft aan een volledig ontwerp.",
  },
  {
    q: "Kan ik bouwen binnen mijn budget?",
    a: "Vaak wel, met de juiste keuzes. We denken mee over waar je kunt besparen zonder in te leveren op kwaliteit, bijvoorbeeld in de vorm van de woning of het moment waarop je afwerking laat doen.",
  },
  {
    q: "Waarom kiezen voor Homan als een andere aannemer goedkoper is?",
    a: "Een lage prijs vooraf zegt weinig over wat je achteraf betaalt. Wij werken met eigen vakmensen, een heldere begroting zonder verrassingen en een planning die we halen. Je hebt één vast aanspreekpunt en we zijn BouwGarant gecertificeerd.",
  },
  {
    q: "Wanneer weet ik wat mijn woning precies kost?",
    a: "Na het eerste gesprek heb je een indicatie. Tijdens de ontwerpfase wordt de begroting steeds preciezer, en voordat de bouw start leggen we de prijs vast in heldere afspraken.",
  },
];

export default function BouwkostenPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Bouwkosten", item: `${BASE}/bouwkosten` },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden px-3 pt-12 sm:px-6 sm:pt-20">
        <HeroBeeldmerk />
        <div className="relative z-10 mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <p className="flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            <BrandMark className="h-2.5 w-3 text-foreground" />
            Bouwkosten
          </p>
          <h1 className="font-display mt-6 max-w-5xl text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.95] tracking-[-0.02em]">
            Wat kost een
            <br />
            <span className="text-[var(--accent)]">woning bouwen?</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/70">
            Bij maatwerk bestaat geen vaste prijs per woning. Wel kunnen we
            eerlijk uitleggen wat de prijs bepaalt, welke kosten erbij komen
            en wat je bij Homan voor je geld krijgt. Wil je weten wat jouw
            plan ongeveer kost? Plan een vrijblijvend bouwkostengesprek.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#aanvraag"
              className="group inline-flex h-[60px] items-center gap-2 rounded-full bg-foreground pl-6 pr-2 text-base font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              <span>Plan een bouwkostengesprek</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a
              href="tel:0547381035"
              className="inline-flex h-[60px] items-center gap-2 rounded-full border border-foreground/20 px-7 text-base font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              Of bel 0547 38 10 35
            </a>
          </div>
        </div>
      </section>

      {/* FACTOREN */}
      <section className="px-3 pt-20 sm:px-6 sm:pt-28">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50 inline-flex items-center gap-2">
            <BrandMark className="h-2.5 w-3 text-[var(--accent)]" />
            Wat bepaalt de prijs
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-4xl leading-tight tracking-tight sm:text-5xl">
            Zes factoren die de bouwkosten bepalen
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {factoren.map((f, i) => (
              <div
                key={f.title}
                className="rounded-[24px] border border-foreground/10 bg-muted p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-[var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-foreground/70">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PER TYPE */}
      <section className="px-3 pt-24 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50 inline-flex items-center gap-2">
            <BrandMark className="h-2.5 w-3 text-[var(--accent)]" />
            Per type woning
          </p>
          <h2 className="font-display mt-3 max-w-3xl text-4xl leading-tight tracking-tight sm:text-5xl">
            Waar zitten de kosten per woningtype?
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {woningtypes.map((t) => (
              <Link
                key={t.slug}
                href={`/woningbouw/${t.slug}`}
                className="group flex flex-col justify-between rounded-[24px] border border-foreground/10 bg-muted p-6 transition-colors hover:border-foreground/25 sm:p-8"
              >
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    Wat kost een {t.name.toLowerCase()} bouwen?
                  </h3>
                  <p className="mt-3 leading-relaxed text-foreground/70">
                    {perType[t.slug]}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                  Meer over de {t.name.toLowerCase()}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BIJKOMENDE KOSTEN + WAT JE KRIJGT */}
      <section className="px-3 pt-24 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Reken ook op deze kosten
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-foreground/70">
                Naast de bouwsom zijn er kosten die je in je totale budget
                meeneemt. We zetten ze in het eerste gesprek graag met je op
                een rij.
              </p>
              <ul className="mt-6 space-y-3">
                {bijkomend.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Wat je bij Homan voor je geld krijgt
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-foreground/70">
                Goedkoper kan bijna altijd. Wij kiezen voor kwaliteit, heldere
                afspraken en een planning die we halen. Veel opdrachtgevers komen
                bij ons via mond-tot-mond.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Een heldere begroting, zonder verrassingen achteraf",
                  "Eigen timmerlieden en metselaars, materieel in eigen beheer",
                  "Een planning die we waarmaken",
                  "Eén vast aanspreekpunt, van eerste gesprek tot oplevering",
                  "BouwGarant gecertificeerd",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <TrustPoints className="mt-16" />
        </div>
      </section>

      {/* FAQ */}
      <section className="px-3 pt-24 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50 inline-flex items-center gap-2">
            <BrandMark className="h-2.5 w-3 text-[var(--accent)]" />
            Veelgestelde vragen
          </p>
          <h2 className="font-display mt-3 max-w-2xl text-4xl leading-tight tracking-tight sm:text-5xl">
            Vragen over bouwkosten
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {faq.map((item) => (
              <div
                key={item.q}
                className="rounded-[24px] border border-foreground/10 bg-muted p-6 sm:p-8"
              >
                <h3 className="text-lg font-semibold tracking-tight">{item.q}</h3>
                <p className="mt-3 leading-relaxed text-foreground/70">{item.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-foreground/70">
            Benieuwd hoe het traject verloopt?{" "}
            <Link href="/werkwijze" className="font-medium text-foreground underline underline-offset-4">
              Bekijk ons stappenplan van gesprek tot sleutel
            </Link>
          </p>
        </div>
      </section>

      <LeadSection
        context="Bouwkosten"
        title="Wat kost"
        accent="jouw woning?"
        intro="In een vrijblijvend bouwkostengesprek nemen we je wensen, kavel en budget door. Je krijgt een eerlijk beeld van wat jouw woning ongeveer gaat kosten."
        defaultWens="bouwkostengesprek"
      />
      <MobileCtaBar label="Plan een bouwkostengesprek" />
    </div>
  );
}
