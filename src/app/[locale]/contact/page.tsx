import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/lib/i18n";
import ContactForm from "./ContactForm";

export function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  return (async () => {
    const { locale } = await params;
    const dict = getDictionary(locale);
    return {
      title: dict.pages.contact.title,
      description: dict.pages.contact.description,
    };
  })();
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  const contactEmail =
    process.env.CONTACT_PUBLIC_EMAIL ?? "info@kaizen-games.studio";
  const contactPhone =
    process.env.CONTACT_PUBLIC_PHONE ?? "+90 555 000 00 00";

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-3xl border border-zinc-200/70 bg-white/70 p-8 backdrop-blur">
        <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white">
          {dict.nav.contact}
        </div>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-950 md:text-4xl">
          {dict.pages.contact.heading}
        </h1>
        <p className="mt-4 max-w-3xl text-pretty text-base leading-7 text-zinc-600 md:text-lg">
          {dict.pages.contact.description}
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div className="rounded-3xl border border-zinc-200/70 bg-zinc-50/40 p-6">
            <div className="text-sm font-semibold text-zinc-950">
              {dict.pages.contact.detailsTitle}
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="text-sm font-semibold text-zinc-900">
                  {dict.common.email}
                </div>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-sm font-medium text-zinc-700 hover:underline"
                >
                  {contactEmail}
                </a>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="text-sm font-semibold text-zinc-900">
                  {dict.common.phone}
                </div>
                <a
                  href={`tel:${contactPhone.replaceAll(" ", "")}`}
                  className="text-sm font-medium text-zinc-700 hover:underline"
                >
                  {contactPhone}
                </a>
              </div>

              <div className="mt-2 rounded-3xl bg-white/70 p-4 ring-1 ring-zinc-200/70">
                <div className="text-sm font-semibold text-zinc-950">
                  {locale === "tr" ? "Yanıt süresi" : "Response time"}
                </div>
                <div className="mt-1 text-sm leading-6 text-zinc-600">
                  {locale === "tr"
                    ? "Genellikle 1-2 iş günü içinde dönüş yaparız."
                    : "We usually get back within 1-2 business days."}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200/70 bg-white/70 p-6">
            <div className="text-sm font-semibold text-zinc-950">
              {dict.pages.contact.formTitle}
            </div>
            <div className="mt-4">
              <ContactForm locale={locale} strings={dict.pages.contact} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

