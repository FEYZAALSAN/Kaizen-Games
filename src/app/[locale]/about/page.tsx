import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/i18n";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  return (async () => {
    const { locale } = await params;
    const dict = getDictionary(locale);
    return {
      title: dict.pages.about.title,
      description: dict.pages.about.description,
    };
  })();
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-3xl border border-zinc-200/70 bg-white/60 p-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
            {locale === "tr" ? "Bize Dair" : "About Us"}
          </h1>
          <p className="mt-4 text-pretty text-base leading-8 text-zinc-600 md:text-lg">
            {dict.pages.about.description}
          </p>
        </div>
      </div>
    </section>
  );
}

