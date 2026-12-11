import type { NextConfig } from "next";

import { defaultLocale, locales } from "./i18n/config";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // The English-only site uses unprefixed public URLs for its static pages.
  async redirects() {
    return locales.map((locale) => ({
      source: `/${locale}/:path*`,
      destination: "/:path*",
      permanent: false,
    }));
  },

  async rewrites() {
    // Only localize page URLs. Vercel serves analytics at nested paths.
    return [
      { source: "/", destination: `/${defaultLocale}` },
      {
        source: "/:page",
        destination: `/${defaultLocale}/:page`,
      },
    ];
  },
};

export default nextConfig;
