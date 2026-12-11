import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";

import { GlobalHeader } from "@/components/GlobalHeader";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { defaultLocale, localeDetails } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

import "./globals.css";

export const metadata: Metadata = {
  title: "Difference Integrated Logistics",
  description:
    "Heavy transport, material movement and logistics solutions across Saudi Arabia.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dictionary = await getDictionary(defaultLocale);
  const { dir } = localeDetails[defaultLocale];

  return (
    <html lang={defaultLocale} dir={dir}>
      <body>
        <I18nProvider locale={defaultLocale} dictionary={dictionary}>
          <GlobalHeader />
          {children}
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
