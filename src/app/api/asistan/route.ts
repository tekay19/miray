import { NextResponse } from "next/server";
import OpenAI from "openai";
import {
  ASSISTANT_INSTRUCTIONS,
  ASSISTANT_MODEL,
  sanitizeHistory,
} from "@/lib/assistant";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "not_configured" },
      { status: 503 },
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
