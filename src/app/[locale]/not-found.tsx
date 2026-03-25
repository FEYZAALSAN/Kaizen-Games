import Link from "next/link";
import { getDictionary } from "@/lib/i18n";

export default function NotFound() {
  const dict = getDictionary("tr");

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-3xl border border-zinc-200/70 bg-white/70 p-8 backdrop-blur">
        <div className="text-sm font-semibold text-zinc-900">404</div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950">
          {dict.nav.contact}: Sayfa bulunamadı
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          {dict.site.name} için bu rota şu an mevcut değil.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/tr"
            className="rounded-2xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            TR Ana Sayfa
          </Link>
          <Link
            href="/en"
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-zinc-900 ring-1 ring-zinc-200 hover:bg-zinc-50"
          >
            EN Home
          </Link>
        </div>
      </div>
    </section>
  );
}

