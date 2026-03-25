import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const year = new Date().getFullYear();

  const socials = [
    {
      name: "Facebook",
      href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2h-2.2C12.5 2 11 3.5 11 5.8V8.5H9v3.2h2V22h3v-10.3h2.6l.4-3.2H14Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M17.6 6.4h.01"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M4.5 9H8v12H4.5V9Z"
            fill="currentColor"
          />
          <path
            d="M6.2 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"
            fill="currentColor"
          />
          <path
            d="M10.2 9H13.5v1.7h.05c.5-1 1.8-2 3.6-2 3.8 0 4.5 2.5 4.5 5.7V21H19v-5.3c0-1.3 0-3-2-3s-2.2 1.4-2.2 2.9V21h-4.6V9Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ?? "#",
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M10 15.3V8.7l6 3.3-6 3.3Z"
            fill="currentColor"
          />
          <path
            d="M21 7.7s-.2-1.4-.8-2A2.8 2.8 0 0 0 18 4.9C15.2 4.6 12 4.6 12 4.6s-3.2 0-6 .3c-1 .1-1.7.5-2.2 1.1-.6.6-.8 2-.8 2S2.8 9.3 2.8 10.9v2.2c0 1.6.4 3.2.4 3.2s.2 1.4.8 2c.5.6 1.2 1 2.2 1.1 2.8.3 6 .3 6 .3s3.2 0 6-.3c1-.1 1.7-.5 2.2-1.1.6-.6.8-2 .8-2s.4-1.6.4-3.2v-2.2c0-1.6-.4-3.2-.4-3.2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <footer className="mt-12 border-t border-red-900/60 bg-gradient-to-b from-red-950 to-red-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr_1fr]">
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white/90">
              {dict.site.name}
            </div>
            <div className="text-sm text-white/70">{dict.site.addressLine}</div>
            <div className="text-xs text-white/60">
              {year} · {dict.footer.copyright}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`/${locale}/about`}
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              {dict.footer.links.about}
            </Link>
            <Link
              href={`/${locale}/games`}
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              {dict.nav.games}
            </Link>
            <Link
              href={`/${locale}/careers`}
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              {dict.footer.links.careers}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="text-sm font-medium text-white/80 hover:text-white"
            >
              {dict.footer.links.contact}
            </Link>
          </div>

          <div>
            <div className="text-sm font-semibold text-white/90">
              {dict.footer.followTitle}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-red-950/40 text-red-50 ring-1 ring-red-700/50 hover:bg-red-950/60"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-red-900/60 bg-red-950/40">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-xs text-white/60">
              © {year} {dict.site.name}. {dict.footer.copyright}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-white/70">
              <a href="#" className="hover:text-white">
                {dict.footer.legal.kvkk}
              </a>
              <a href="#" className="hover:text-white">
                {dict.footer.legal.privacy}
              </a>
              <a href="#" className="hover:text-white">
                {dict.footer.legal.terms}
              </a>
              <a href="#" className="hover:text-white">
                {dict.footer.legal.cookies}
              </a>
              <a href="#" className="hover:text-white">
                {dict.footer.legal.cookieSettings}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

