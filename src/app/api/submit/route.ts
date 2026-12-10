import { NextResponse } from "next/server";
import { isValidEmail, isValidPhone, sanitizeText } from "@/lib/security";

const ALLOWED_TYPES = new Set(["appointment", "contact", "apply", "review"]);

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot trap for automated spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200, headers: { "Cache-Control": "no-store" } });
  }

  const type = sanitizeText(body.type, 24);
  if (!ALLOWED_TYPES.has(type)) {
    return NextResponse.json({ error: "Invalid submission type." }, { status: 400 });
  }

  const name = sanitizeText(body.name, 100);
  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }

  if (type === "appointment" || type === "apply") {
    const phone = sanitizeText(body.phone, 24);
    if (!isValidPhone(phone)) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }
  }

  if (body.email !== undefined && String(body.email).trim() !== "") {
    const email = sanitizeText(body.email, 160);
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
  }

  return NextResponse.json(
    { ok: true, receivedAt: new Date().toISOString() },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

