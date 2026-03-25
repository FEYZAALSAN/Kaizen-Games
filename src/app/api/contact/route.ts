import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  locale?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  let payload: ContactPayload;
  try {
    payload = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const name = String(payload?.name ?? "").trim();
  const email = String(payload?.email ?? "").trim();
  const message = String(payload?.message ?? "").trim();
  const locale = String(payload?.locale ?? "tr");

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields" },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email" },
      { status: 400 },
    );
  }

  const contactTo = process.env.CONTACT_TO_EMAIL;
  const fromFallback = process.env.CONTACT_FROM_EMAIL ?? email;

  // SMTP ayarları yoksa, yine de endpoint çalışsın diye log'a düşelim.
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const subject =
    locale === "en"
      ? "New contact message"
      : "Yeni iletişim mesajı";

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Message: ${message}`,
    `Locale: ${locale}`,
  ].join("\n");

  if (!contactTo || !smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    console.log("[contact] SMTP not configured. Payload:\n", {
      name,
      email,
      locale,
      messagePreview: message.slice(0, 500),
    });
    return NextResponse.json({ ok: true, warning: true });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromFallback,
      to: contactTo,
      replyTo: email,
      subject,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to send email" },
      { status: 500 },
    );
  }
}

