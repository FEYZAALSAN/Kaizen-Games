import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isSupported = SUPPORTED_LOCALES.includes(
    locale as (typeof SUPPORTED_LOCALES)[number],
  );

  if (!isSupported) return {};

  const dict = getDictionary(locale);
  return {
    title: dict.site.name,
    description: dict.site.tagline,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeRaw } = await params;
  const locale = localeRaw as Locale;
  if (!SUPPORTED_LOCALES.includes(locale)) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <SiteHeader locale={locale} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}

