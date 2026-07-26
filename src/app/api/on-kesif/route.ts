import { NextResponse } from "next/server";
import { storeSubmission } from "@/lib/store-submission";
import { notifyOwnerOnWhatsApp } from "@/lib/whatsapp-client";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 4000;

// Public, unauthenticated endpoint — cap submissions per IP.
const RATE_LIMIT = { limit: 5, windowMs: 60_000 };

function truncate(value: string, max: number) {
  return value.slice(0, max);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = checkRateLimit(`on-kesif:${ip}`, RATE_LIMIT);
  if (!allowed) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? truncate(body.name.trim(), MAX_FIELD_LENGTH) : "";
  const email = typeof body?.email === "string" ? truncate(body.email.trim(), MAX_FIELD_LENGTH) : "";
  const phone = typeof body?.phone === "string" ? truncate(body.phone.trim(), MAX_FIELD_LENGTH) : "";
  const location =
    typeof body?.location === "string" ? truncate(body.location.trim(), MAX_FIELD_LENGTH) : "";
  const message =
    typeof body?.message === "string" ? truncate(body.message.trim(), MAX_MESSAGE_LENGTH) : "";

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  await storeSubmission("on-kesif.jsonl", { name, email, phone, location, message });

  await notifyOwnerOnWhatsApp(
    `🏗️ Yeni ön keşif talebi\n\nAd: ${name}\nE-posta: ${email}${phone ? `\nTelefon: ${phone}` : ""}${location ? `\nKonum: ${location}` : ""}\n\nNot:\n${message}`,
  );

  return NextResponse.json({ ok: true });
}
