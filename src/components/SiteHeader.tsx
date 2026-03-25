import Link from "next/link";
import LogoMark from "@/components/LogoMark";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href={`/${locale}`}
          className="flex items-center whitespace-nowrap"
        >
          <LogoMark />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <Link
            href={`/${locale}/about`}
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
          >
            {dict.nav.about}
          </Link>
          <Link
            href={`/${locale}/games`}
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
          >
            {dict.nav.games}
          </Link>
          <Link
            href={`/${locale}/careers`}
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
          >
            {dict.nav.careers}
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
          >
            {dict.nav.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} />
          <Link
            href={`/${locale}/contact`}
            className="hidden rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 md:inline-flex"
          >
            {dict.nav.contact}
          </Link>
        </div>
      </div>
    </header>
  );
}

