import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sora } from "next/font/google";
import { getDictionary, type Locale } from "@/lib/i18n";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const featuredGames = [
  {
    name: "Stellar Tactics",
    description: "Strateji + aksiyon: hızlı seanslar, derin taktikler.",
  },
  {
    name: "Royal Arcadia",
    description: "Casual keşif: hikaye, bulmaca ve karakterler.",
  },
];

/** itch.io profil veya oyun sayfanızın tam bağlantısı */
const ITCH_PAGE_URL = "https://itch.io";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.pages.home.title,
    description: dict.site.tagline,
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-6">
        <div className="mb-8 grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2
              className={`${sora.className} text-3xl font-bold tracking-tight text-red-700 md:text-4xl`}
            >
              Kaizen Games&apos;e hos geldin.
            </h2>
            <p className="mt-4 text-pretty text-base leading-8 text-zinc-600 md:text-lg">
              Yuksek kaliteli gorsellik ve yenilikci mekaniklerle, mobil oyunun
              gelecegini yeniden tanimlamayi hedefliyoruz.
            </p>
          </div>

          <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200/70">
            <div className="relative aspect-[4/3]">
              <Image
                src="/home-top-right.png"
                alt="Her gün bir adım daha ileriye görseli"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-[1fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200/70">
            <div className="relative aspect-[4/3]">
              <Image
                src="/home-about-left.png"
                alt="Çizim yapan kişi"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-left"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
              {locale === "tr" ? "Her Gün Bir Adım Daha İleriye" : "About Us"}
            </h2>
            <p className="mt-4 text-pretty text-base leading-8 text-zinc-600 md:text-lg">
              {locale === "tr"
                ? 'Kaizen Games Studio olarak bizler, oyunun sadece bir eglence degil, surekli evrilen bir sanat formu olduguna inaniyoruz. Adimizi aldigimiz "Kaizen" felsefesiyle; her satir kodda, her tasarim pikselinde ve her oyun dongusunde mukemmeli degil, "daha iyi olani" ariyoruz.'
                : dict.pages.about.description}
            </p>
          </div>
        </div>

        <div id="hedef" className="mt-16 scroll-mt-24">
          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                {locale === "tr" ? "Where we want to be" : "Where we want to be"}
              </p>
              <h2
                className={`${sora.className} mt-2 text-3xl font-bold tracking-tight text-zinc-950 md:text-5xl`}
              >
                {locale === "tr" ? "Hedefimiz" : "Our Goal"}
              </h2>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                {locale === "tr" ? "Hedef" : "Goal"}
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-700">
                {dict.pages.home.journeyNorthStar}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 md:p-8">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_260px_minmax(0,1fr)]">
              <div className="space-y-6">
                <article className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    2027
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-zinc-950">
                    {locale === "tr"
                      ? "Profesyonellik"
                      : "Professionalism"}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {locale === "tr"
                      ? "Match-3 analizi, oyun döngüsü optimizasyonu ve temiz mimari odağında güçlü üretim. Blender çalışmalarımı da bu üretim disipliniyle güçlendiriyorum."
                      : "Strong production focus on Match-3 analysis, gameplay loop optimization, and clean architecture, reinforced with Blender output."}
                  </p>
                  <a
                    href={ITCH_PAGE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center rounded-full border border-zinc-300 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-100"
                  >
                    {dict.pages.home.journeyCtaItch}
                  </a>
                </article>

                <article className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    2026
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-zinc-950">
                    {locale === "tr" ? "Temeller" : "Foundations"}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {locale === "tr"
                      ? "Unity ve C# temelleri, küçük ama tamamlanmış projeler ve düzenli öğrenme ritmiyle sağlam altyapı."
                      : "Unity and C# fundamentals, small complete projects, and a consistent learning cadence."}
                  </p>
                </article>
              </div>

              <div className="relative hidden md:block">
                <div
                  className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-zinc-200"
                  aria-hidden
                />
                {["2028", "2027", "2026"].map((year, idx) => (
                  <div
                    key={year}
                    className="absolute left-1/2 -translate-x-1/2"
                    style={{ top: `${idx * 38}%` }}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-300 bg-white text-base font-semibold text-zinc-700 shadow-sm">
                      {year}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                  <div className="relative mb-4 overflow-hidden rounded-xl border border-zinc-200">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src="/blender-showcase.png"
                        alt={locale === "tr" ? "Blender 3B çizim vitrin görseli" : "Blender 3D showcase visual"}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    2025
                  </p>
                  <h3 className="mt-1.5 text-xl font-semibold text-zinc-950">
                    {dict.pages.home.journeyBlenderTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {dict.pages.home.journeyBlenderLead}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={`/${locale}/contact`}
                      className="inline-flex items-center rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-zinc-800"
                    >
                      {dict.pages.home.journeyCtaContact}
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            {dict.pages.home.highlightsTitle}
          </h2>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              title: locale === "tr" ? "Oynanış odaklı" : "Gameplay first",
              body:
                locale === "tr"
                  ? "Net hedefler, akıcı kontrol hissi ve öğrenilebilir seviye tasarımı."
                  : "Clear goals, smooth control feel, and learnable level design.",
            },
            {
              title: locale === "tr" ? "Sürdürülebilir tasarım" : "Sustainable design",
              body:
                locale === "tr"
                  ? "Zamanla büyüyen içerik ve ölçülebilir geliştirme planları."
                  : "Content that evolves over time and measurable iteration plans.",
            },
            {
              title: locale === "tr" ? "Ekip sahipliği" : "Team ownership",
              body:
                locale === "tr"
                  ? "Fikirden yayına uzanan süreçte sorumluluk ve şeffaf iletişim."
                  : "Ownership across the full journey and transparent communication.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-zinc-200/70 bg-white/70 p-6 backdrop-blur"
            >
              <div className="text-base font-semibold text-zinc-950">
                {card.title}
              </div>
              <div className="mt-2 text-sm leading-6 text-zinc-600">
                {card.body}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-zinc-200/60 bg-zinc-50/40">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              {dict.pages.games.featuredTitle}
            </h2>
            <Link
              href={`/${locale}/games`}
              className="text-sm font-semibold text-zinc-900 hover:underline"
            >
              {dict.common.viewAll}
            </Link>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {featuredGames.map((game, idx) => (
              <div
                key={game.name}
                className="group relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/70 p-6 backdrop-blur"
              >
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(40%_50%_at_20%_0%,rgba(0,0,0,0.06),transparent)] opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex items-center justify-between gap-3">
                  <div className="text-lg font-semibold text-zinc-950">
                    {game.name}
                  </div>
                  <div className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-white">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {game.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={`/${locale}/games`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:underline"
                  >
                    {locale === "tr" ? "Detaylar" : "Details"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

