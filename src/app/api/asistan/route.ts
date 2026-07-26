import { NextResponse } from "next/server";
import OpenAI from "openai";
import {
  ASSISTANT_INSTRUCTIONS,
  ASSISTANT_MODEL,
  sanitizeHistory,
} from "@/lib/assistant";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

// Public, unauthenticated endpoint — cap both burst and sustained usage per
// IP so a script can't run up OpenAI spend.
const BURST_LIMIT = { limit: 6, windowMs: 60_000 };
const HOURLY_LIMIT = { limit: 30, windowMs: 60 * 60_000 };

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "not_configured" },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);
  const burst = checkRateLimit(`asistan:burst:${ip}`, BURST_LIMIT);
  const hourly = checkRateLimit(`asistan:hourly:${ip}`, HOURLY_LIMIT);
  if (!burst.allowed || !hourly.allowed) {
    const retryAfterSeconds = Math.max(
      burst.retryAfterSeconds,
      hourly.retryAfterSeconds,
    );
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  const body = await request.json().catch(() => null);
  const messages = sanitizeHistory(body?.messages);
  if (!messages) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const client = new OpenAI({ apiKey });

  try {
    const response = await client.responses.create({
      model: ASSISTANT_MODEL,
      instructions: ASSISTANT_INSTRUCTIONS,
      input: messages,
      max_output_tokens: 500,
    });

    return NextResponse.json({ reply: response.output_text });
  } catch (error) {
    const status =
      typeof error === "object" && error && "status" in error
        ? Number((error as { status?: number }).status)
        : undefined;

    if (status === 429) {
      return NextResponse.json({ error: "rate_limited" }, { status: 503 });
    }

    return NextResponse.json({ error: "upstream_error" }, { status: 502 });
  }
}
