import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { places } from "@/data/places";
import { services } from "@/data/services";
import { woningtypes } from "@/data/woningtypes";
import { articles } from "@/data/articles";

const BASE = "https://www.bouwbedrijfhoman.nl";
const STATIC_ROUTES = [
  "",
  "/diensten",
  "/projecten",
  "/bouwkosten",
  "/werkwijze",
  "/werkgebied",
  "/actueel",
  "/over-ons",
  "/werken-bij",
  "/werken-bij/projectleider-werkvoorbereider",
  "/werken-bij/metselaar",
  "/contact",
  "/privacybeleid",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Geen lastModified voor pagina's zonder echte wijzigingsdatum: een
  // datum die bij elke build "nu" is, leert Google die waarde te negeren.

  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/bouwkosten" || path === "/werkwijze" ? 0.8 : 0.7,
  }));

  const serviceEntries = services.map((s) => ({
    url: `${BASE}/diensten/${s.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const woningtypeEntries = woningtypes.map((t) => ({
    url: `${BASE}/woningbouw/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const placeEntries = places.map((p) => ({
    url: `${BASE}/werkgebied/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectEntries = projects.map((p) => ({
    url: `${BASE}/projecten/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const articleEntries = articles.map((a) => ({
    url: `${BASE}/actueel/${a.slug}`,
    ...(a.date ? { lastModified: new Date(a.date) } : {}),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...woningtypeEntries,
    ...placeEntries,
    ...projectEntries,
    ...articleEntries,
  ];
}
