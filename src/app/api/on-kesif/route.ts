import { NextResponse } from "next/server";
import { storeSubmission } from "@/lib/store-submission";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const location = typeof body?.location === "string" ? body.location.trim() : "";
  const area = typeof body?.area === "string" ? body.area.trim() : "";
  const serviceType = typeof body?.serviceType === "string" ? body.serviceType.trim() : "";
  const date = typeof body?.date === "string" ? body.date.trim() : "";
  const time = typeof body?.time === "string" ? body.time.trim() : "";
  const meetingType = typeof body?.meetingType === "string" ? body.meetingType.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !EMAIL_RE.test(email) || !serviceType || !date || !time) {
    return NextResponse.json({ error: "invalid_input" }, { status: 400 });
  }

  await storeSubmission("on-kesif.jsonl", {
    name,
    email,
    phone,
    location,
    area,
    serviceType,
    date,
    time,
    meetingType,
    message,
  });

  return NextResponse.json({ ok: true });
}
