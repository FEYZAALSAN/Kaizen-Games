import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";

const roles = [
  {
    titleTr: "Unity Geliştirici",
    titleEn: "Unity Developer",
    descTr: "Oynanış, performans ve araçlar tarafında aktif rol al.",
    descEn: "Own gameplay, performance, and tooling improvements.",
  },
  {
    titleTr: "UI/UX Tasarımcı",
    titleEn: "UI/UX Designer",
    descTr: "Dönüşüm odaklı arayüzler ve kullanıcı deneyimi tasarla.",
    descEn: "Design conversion-focused UI and user experiences.",
  },
  {
    titleTr: "Backend Geliştirici",
    titleEn: "Backend Developer",
    descTr: "Oyun servisleri, kullanıcı sistemi ve operasyon altyapısı geliştir.",
    descEn: "Build game services, user systems, and ops infrastructure.",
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
    title: dict.pages.careers.title,
    description: dict.pages.careers.description,
  };
}

export default async function CareersPage({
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
          {dict.nav.careers}
        </div>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
          {dict.pages.careers.heading}
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-base leading-7 text-zinc-600 md:text-lg">
          {dict.pages.careers.description}
        </p>

        <div className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
            {dict.pages.careers.rolesTitle}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {roles.map((role, idx) => (
              <div
                key={`${role.titleTr}-${idx}`}
                className="rounded-3xl border border-zinc-200/70 bg-zinc-50/40 p-6"
              >
                <div className="text-sm font-semibold text-zinc-950">
                  {locale === "tr" ? role.titleTr : role.titleEn}
                </div>
                <div className="mt-2 text-sm leading-6 text-zinc-600">
                  {locale === "tr" ? role.descTr : role.descEn}
                </div>
                <div className="mt-5">
                  <Link
                    href={`/${locale}/contact`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 hover:underline"
                  >
                    {dict.pages.careers.applyCta} <span aria-hidden="true">→</span>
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

