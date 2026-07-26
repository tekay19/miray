import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import OpenAI from "openai";
import { ASSISTANT_INSTRUCTIONS, ASSISTANT_MODEL } from "@/lib/assistant";
import { getHistory, appendHistory } from "@/lib/whatsapp-history";
import { sendWhatsAppMessage } from "@/lib/whatsapp-client";
import { checkRateLimit } from "@/lib/rate-limit";

// Signature-verified, but a compromised/spammy sender could still loop
// messages — cap OpenAI calls per phone number too.
const WHATSAPP_HOURLY_LIMIT = { limit: 30, windowMs: 60 * 60_000 };

// Meta calls this once, at setup time, to verify you control the endpoint.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (
    mode === "subscribe" &&
    token &&
    token === process.env.WHATSAPP_VERIFY_TOKEN
  ) {
    return new NextResponse(challenge, { status: 200 });
  }

  return new NextResponse("forbidden", { status: 403 });
}

function isValidSignature(rawBody: string, signatureHeader: string | null) {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  if (!appSecret) return true; // not configured yet — skip verification
  if (!signatureHeader?.startsWith("sha256=")) return false;

  const expected = createHmac("sha256", appSecret).update(rawBody).digest("hex");
  const provided = signatureHeader.slice("sha256=".length);

  const expectedBuf = Buffer.from(expected, "hex");
  const providedBuf = Buffer.from(provided, "hex");
  if (expectedBuf.length !== providedBuf.length) return false;
  return timingSafeEqual(expectedBuf, providedBuf);
}

export async function POST(request: Request) {
  const rawBody = await request.text();

  if (!isValidSignature(rawBody, request.headers.get("x-hub-signature-256"))) {
    return new NextResponse("invalid signature", { status: 401 });
  }

  // Meta requires a fast 200 response; do the real work after parsing but
  // don't let a downstream failure turn into a webhook retry storm.
  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ ok: true });
  }

  processIncoming(payload).catch((err) => {
    console.error("whatsapp webhook processing failed", err);
  });

  return NextResponse.json({ ok: true });
}

async function processIncoming(payload: unknown) {
  const entries = (payload as { entry?: unknown[] })?.entry;
  if (!Array.isArray(entries)) return;

  for (const entry of entries) {
    const changes = (entry as { changes?: unknown[] })?.changes;
    if (!Array.isArray(changes)) continue;

    for (const change of changes) {
      const value = (change as { value?: Record<string, unknown> })?.value;
      const messages = value?.messages;
      if (!Array.isArray(messages)) continue;

      for (const message of messages) {
        const m = message as {
          from?: string;
          type?: string;
          text?: { body?: string };
        };
        if (m.type !== "text" || !m.from || !m.text?.body) continue;

        await handleTextMessage(m.from, m.text.body);
      }
    }
  }
}

async function handleTextMessage(from: string, text: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return;

  const { allowed } = checkRateLimit(`whatsapp:${from}`, WHATSAPP_HOURLY_LIMIT);
  if (!allowed) return;

  const history = await getHistory(from);
  const client = new OpenAI({ apiKey });

  const response = await client.responses.create({
    model: ASSISTANT_MODEL,
    instructions: ASSISTANT_INSTRUCTIONS,
    input: [...history, { role: "user", content: text }],
    max_output_tokens: 500,
  });

  const reply = response.output_text;
  if (!reply) return;

  await appendHistory(from, text, reply);
  await sendWhatsAppMessage(from, reply);
}
