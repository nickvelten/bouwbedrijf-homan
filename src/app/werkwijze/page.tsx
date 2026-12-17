import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { HeroBeeldmerk } from "@/components/hero-beeldmerk";
import { ReviewCards } from "@/components/review-cards";
import { LeadSection } from "@/components/lead-section";
import { stappen, doorlooptijdNotitie } from "@/data/werkwijze";

const BASE = "https://www.bouwbedrijfhoman.nl";

export const metadata: Metadata = {
  title: "Werkwijze: van eerste gesprek tot sleutel",
  description:
    "Zo verloopt het bouwen van je woning met Bouwbedrijf Homan: kennismaking, ontwerp en begroting, vergunningen, bouw en oplevering. Met per stap wat je kunt verwachten.",
  alternates: { canonical: `${BASE}/werkwijze` },
  openGraph: {
    title: "Werkwijze: van eerste gesprek tot sleutel",
    description:
      "Zo verloopt het bouwen van je woning met Bouwbedrijf Homan, in vijf stappen.",
    images: ["/images/projecten/villa-te-enter-4/01.jpg"],
  },
};

export default function WerkwijzePage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Werkwijze", item: `${BASE}/werkwijze` },
    ],
  };

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden px-3 pt-12 sm:px-6 sm:pt-20">
        <HeroBeeldmerk />
        <div className="relative z-10 mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <p className="flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            <BrandMark className="h-2.5 w-3 text-foreground" />
            Werkwijze
          </p>
          <h1 className="font-display mt-6 max-w-5xl text-[clamp(2.75rem,6.5vw,6rem)] leading-[0.95] tracking-[-0.02em]">
            Van eerste gesprek
            <br />
            <span className="text-[var(--accent)]">tot sleutel.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/70">
            Een woning laten bouwen is een grote stap. Daarom laten we vooraf
            zien hoe het traject bij Homan verloopt, en wat je per stap van
            ons kunt verwachten. Persoonlijk, met heldere afspraken en een
            planning die we halen.
          </p>
          <p className="mt-6 inline-flex max-w-2xl items-start gap-3 rounded-[20px] border border-foreground/10 bg-muted px-5 py-4 text-foreground/80">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            {doorlooptijdNotitie}
          </p>
        </div>
      </section>

      {/* STAPPEN */}
      <section className="px-3 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <ol className="space-y-4">
            {stappen.map((s, i) => (
              <li
                key={s.title}
                className="grid gap-6 rounded-[28px] border border-foreground/10 bg-muted p-6 sm:p-10 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground font-mono text-lg text-background">
                    {i + 1}
                  </span>
                  <h2 className="font-display mt-5 text-3xl leading-tight tracking-tight">
                    {s.title}
                  </h2>
                  <p className="mt-2 font-medium text-foreground/60">{s.kort}</p>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-lg leading-relaxed text-foreground/75">{s.text}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                    {s.punten.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-foreground/70">
            Wil je eerst weten wat je kwijt bent?{" "}
            <Link href="/bouwkosten" className="font-medium text-foreground underline underline-offset-4">
              Lees wat een woning bouwen kost
            </Link>
          </p>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-3 pt-24 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/50 inline-flex items-center gap-2">
                <BrandMark className="h-2.5 w-3 text-[var(--accent)]" />
                Ervaringen
              </p>
              <h2 className="font-display mt-3 max-w-2xl text-4xl leading-tight tracking-tight sm:text-5xl">
                Zo ervaren opdrachtgevers het
              </h2>
            </div>
            <Link
              href="/projecten"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-foreground/15 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/5"
            >
              Bekijk onze projecten
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ReviewCards className="mt-10" />
        </div>
      </section>

      <LeadSection
        context="Werkwijze"
        title="Zet de"
        accent="eerste stap."
        intro="Plan een vrijblijvende kennismaking. We bespreken je wensen, je kavel en je budget, en je weet daarna precies hoe het verder gaat."
      />
    </div>
  );
}
