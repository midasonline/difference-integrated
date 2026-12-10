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
    return [
      {
        source: "/:path*",
        destination: `/${defaultLocale}/:path*`,
      },
    ];
  },
};

export default nextConfig;
