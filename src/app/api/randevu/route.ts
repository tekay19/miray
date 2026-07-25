import { NextResponse } from "next/server";
import { storeSubmission } from "@/lib/store-submission";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const date = typeof body?.date === "string" ? body.date.trim() : "";
  const time = typeof body?.time === "string" ? body.time.trim() : "";
  const meetingType = typeof body?.meetingType === "string" ? body.meetingType.trim() : "";
  const note = typeof body?.note === "string" ? body.note.trim() : "";

  if (!name || !EMAIL_RE.test(email) || !date || !time) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  await storeSubmission("randevu.jsonl", {
    name,
    email,
    phone,
    date,
    time,
    meetingType,
    note,
  });

  return NextResponse.json({ ok: true });
}
