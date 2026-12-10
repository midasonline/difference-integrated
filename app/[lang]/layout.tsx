import { defaultLocale } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: defaultLocale }];
}

export default function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
