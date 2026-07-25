import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "inquiries.jsonl");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !EMAIL_RE.test(email) || !message) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  const entry = {
    name,
    email,
    phone,
    message,
    receivedAt: new Date().toISOString(),
  };

  // Local append-only log. On a serverless host (e.g. Vercel) the filesystem
  // is not persistent between invocations — swap this for real storage or an
  // email/CRM integration before going to production.
  await mkdir(DATA_DIR, { recursive: true });
  await appendFile(DATA_FILE, JSON.stringify(entry) + "\n", "utf8");

  return NextResponse.json({ ok: true });
}
