"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

type ContactStrings = Dictionary["pages"]["contact"];

function isValidEmail(email: string) {
  // Basit e-posta kontrolü (tam RFC değil, pratik doğrulama).
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactForm({
  locale,
  strings,
}: {
  locale: Locale;
  strings: ContactStrings;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const [result, setResult] = useState<
    | { ok: true; warning?: boolean }
    | { ok: false; error?: string }
    | null
  >(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setResult(null);

    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = strings.required;
    if (!email.trim() || !isValidEmail(email)) nextErrors.email = strings.invalidEmail;
    if (message.trim().length < 10) nextErrors.message = strings.messageMin;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          locale,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        warning?: boolean;
        error?: string;
      };

      if (!res.ok || data.ok !== true) {
        setResult({ ok: false, error: data.error });
        return;
      }

      setResult({ ok: true, warning: data.warning });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setResult({ ok: false, error: err instanceof Error ? err.message : "Unknown error" });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className="text-sm font-semibold text-zinc-900">
          {strings.nameLabel}
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 text-sm outline-none ring-0 transition-shadow focus:border-zinc-300 focus:shadow-[0_0_0_4px_rgba(0,0,0,0.04)]"
          placeholder={locale === "tr" ? "Örn. Ayşe Yılmaz" : "e.g. Ayşe Yılmaz"}
          autoComplete="name"
        />
        {errors.name ? (
          <div className="mt-1 text-xs font-medium text-red-600">{errors.name}</div>
        ) : null}
      </div>

      <div>
        <label className="text-sm font-semibold text-zinc-900">
          {strings.emailLabel}
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 text-sm outline-none ring-0 transition-shadow focus:border-zinc-300 focus:shadow-[0_0_0_4px_rgba(0,0,0,0.04)]"
          placeholder="name@example.com"
          autoComplete="email"
        />
        {errors.email ? (
          <div className="mt-1 text-xs font-medium text-red-600">{errors.email}</div>
        ) : null}
      </div>

      <div>
        <label className="text-sm font-semibold text-zinc-900">
          {strings.messageLabel}
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="mt-2 w-full resize-none rounded-2xl border border-zinc-200 bg-white/70 px-4 py-3 text-sm outline-none transition-shadow focus:border-zinc-300 focus:shadow-[0_0_0_4px_rgba(0,0,0,0.04)]"
          placeholder={
            locale === "tr"
              ? "Mesajınızı buraya yazın..."
              : "Write your message here..."
          }
        />
        {errors.message ? (
          <div className="mt-1 text-xs font-medium text-red-600">
            {errors.message}
          </div>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSending}
        className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-zinc-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSending ? strings.sendingButton : strings.sendButton}
      </button>

      {result?.ok === true ? (
        <div className="rounded-3xl border border-emerald-200/80 bg-emerald-50/70 p-5">
          <div className="text-sm font-semibold text-emerald-900">
            {strings.successTitle}
          </div>
          <div className="mt-1 text-sm leading-6 text-emerald-900/90">
            {strings.successBody}
          </div>
          {result.warning ? (
            <div className="mt-3 rounded-2xl bg-white/70 p-3 text-xs font-medium text-amber-800 ring-1 ring-amber-200/70">
              {strings.warningEnv}
            </div>
          ) : null}
        </div>
      ) : null}

      {result?.ok === false ? (
        <div className="rounded-3xl border border-red-200/80 bg-red-50/60 p-5">
          <div className="text-sm font-semibold text-red-900">
            {strings.errorTitle}
          </div>
          {result.error ? (
            <div className="mt-1 text-sm leading-6 text-red-900/90">
              {result.error}
            </div>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

