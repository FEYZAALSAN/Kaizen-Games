import Link from "next/link";
import { SUPPORTED_LOCALES, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({
  currentLocale,
}: {
  currentLocale: Locale;
}) {
  return (
    <div className="flex items-center gap-2">
      {SUPPORTED_LOCALES.map((locale) => {
        // Basit ve hydration-safe: dil değiştirince ilgili ana sayfaya gider.
        // (İstersen sonra mevcut rotayı koruyan sürümü tekrar ekleriz.)
        const href = `/${locale}`;
        const isActive = locale === currentLocale;
        return (
          <Link
            key={locale}
            href={href}
            className={[
              "rounded-full px-3 py-1 text-sm font-medium transition-colors ring-1 ring-inset",
              isActive
                ? "bg-zinc-900 text-white ring-zinc-900"
                : "bg-white/70 text-zinc-800 ring-zinc-200 hover:bg-white",
            ].join(" ")}
            aria-current={isActive ? "page" : undefined}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}

