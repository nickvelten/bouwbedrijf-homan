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
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/bouwkosten" || path === "/werkwijze" ? 0.8 : 0.7,
  }));

  const serviceEntries = services.map((s) => ({
    url: `${BASE}/diensten/${s.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const woningtypeEntries = woningtypes.map((t) => ({
    url: `${BASE}/woningbouw/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const placeEntries = places.map((p) => ({
    url: `${BASE}/werkgebied/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectEntries = projects.map((p) => ({
    url: `${BASE}/projecten/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  const articleEntries = articles.map((a) => ({
    url: `${BASE}/actueel/${a.slug}`,
    lastModified: a.date ? new Date(a.date) : now,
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
