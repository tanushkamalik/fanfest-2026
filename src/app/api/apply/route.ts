import { NextRequest, NextResponse } from "next/server";
import { isValidEmail, isValidPhone } from "@/lib/validation";

// Very small in-memory list — resets whenever the serverless function
// cold-starts, so this is only useful for local `npm run dev` testing.
// For real persistence, swap this for a database call, an email send
// (e.g. Resend/SendGrid), or a Google Sheets / Airtable webhook.
type Application = Record<string, unknown> & { id: number; submittedAt: string };
const applications: Application[] = [];

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const { firstName, lastName, email, phone } = body as Record<string, string>;

  if (!firstName || !lastName || !email) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address." }, { status: 400 });
  }

  if (phone && !isValidPhone(phone)) {
    return NextResponse.json({ ok: false, error: "Invalid phone number." }, { status: 400 });
  }

  const entry: Application = {
    ...body,
    id: Date.now(),
    submittedAt: new Date().toISOString(),
  };
  applications.push(entry);

  console.log("New FanFest 2026 application:", entry);

  return NextResponse.json({ ok: true, id: entry.id }, { status: 201 });
}

export async function GET() {
  return NextResponse.json(applications);
}
