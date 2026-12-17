import type { NextConfig } from "next";
import { articles } from "./src/data/articles";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  async redirects() {
    return [
      // /woningbouw zelf heeft geen pagina; de typepagina's leven eronder.
      {
        source: "/woningbouw",
        destination: "/diensten/woningbouw",
        permanent: true,
      },
      // Nieuwsberichten stonden op de oude WordPress-site direct onder de
      // root (bijv. /bouwbedrijf-homan-bestaat-40-jaar/). Behoud die links
      // en hun vindbaarheid door ze door te sturen naar /actueel/.
      ...articles.map((a) => ({
        source: `/${a.slug}`,
        destination: `/actueel/${a.slug}`,
        permanent: true,
      })),
    ];
  },
  images: {
    // Skip on-the-fly optimization in dev to avoid sharp RAM spikes on large source images
    unoptimized: process.env.NODE_ENV === "development",
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    qualities: [40, 45, 60, 70, 72, 75, 80, 85],
    // Insert 1440w so 1280-1440px viewports don't reach for the 1920w bucket
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
  },
};

export default nextConfig;
