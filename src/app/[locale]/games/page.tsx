import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";

const allGames = [
  {
    name: "Stellar Tactics",
    blurb: "Strateji + aksiyon: kısa seans, derin taktik.",
    statusTr: "Yapım aşamasında",
    statusEn: "In development",
  },
  {
    name: "Royal Arcadia",
    blurb: "Casual keşif: hikaye, bulmaca ve karakterler.",
    statusTr: "Yakında",
    statusEn: "Coming soon",
  },
  {
    name: "Puzzle Harbor",
    blurb: "Yeni mekaniğe sahip bulmaca serileri.",
    statusTr: "Yakında",
    statusEn: "Coming soon",
  },
  {
    name: "Kingdom Loop",
    blurb: "Zamanla büyüyen içerik döngüsü.",
    statusTr: "Planlama",
    statusEn: "Planning",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.pages.games.title,
    description: dict.pages.games.description,
  };
}

export default async function GamesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-3xl border border-zinc-200/70 bg-white/70 p-8 backdrop-blur">
        <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white">
          {dict.nav.games}
        </div>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
          {dict.pages.games.heading}
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-base leading-7 text-zinc-600 md:text-lg">
          {dict.pages.games.description}
        </p>

        <div className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
            {dict.pages.games.featuredTitle}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {allGames.map((game) => (
              <div
                key={game.name}
                className="rounded-3xl border border-zinc-200/70 bg-zinc-50/40 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-semibold text-zinc-950">
                      {game.name}
                    </div>
                    <div className="mt-2 text-sm leading-6 text-zinc-600">
                      {game.blurb}
                    </div>
                  </div>
                  <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-zinc-800 ring-1 ring-zinc-200">
                    {locale === "tr" ? game.statusTr : game.statusEn}
                  </div>
                </div>

                <div className="mt-5">
                  <Link
                    href={`/${locale}/contact`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:underline"
                  >
                    {locale === "tr" ? "İlgi bildir" : "Express interest"}{" "}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

