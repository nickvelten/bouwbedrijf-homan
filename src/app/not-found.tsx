import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { woningtypes } from "@/data/woningtypes";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false },
};

export default function NotFound() {
  const links = [
    ...woningtypes.map((t) => ({ href: `/woningbouw/${t.slug}`, label: `${t.name} laten bouwen` })),
    { href: "/projecten", label: "Onze projecten" },
    { href: "/bouwkosten", label: "Wat kost een woning bouwen?" },
    { href: "/werkwijze", label: "Onze werkwijze" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <section className="px-3 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <p className="flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          <BrandMark className="h-2.5 w-3 text-foreground" />
          404
        </p>
        <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] tracking-[-0.02em]">
          Deze pagina
          <br />
          <span className="text-[var(--accent)]">bestaat niet (meer).</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/70">
          Misschien is de pagina verhuisd. Hieronder vind je de meest bezochte
          pagina&apos;s, of bel ons op{" "}
          <a href="tel:0547381035" className="font-medium text-foreground underline underline-offset-4">
            0547 38 10 35
          </a>
          .
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-foreground/10 bg-muted p-5 font-semibold tracking-tight transition-colors hover:border-foreground/25"
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
