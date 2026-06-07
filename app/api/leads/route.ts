import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/leads";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function clean(v: unknown, max: number): string | undefined {
  const s = String(v ?? "").trim().slice(0, max);
  return s || undefined;
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const rl = rateLimit(`leads:${ip}`, { limit: 20, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  await saveLead({
    email,
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    plan: clean(body.plan, 60),
    source: clean(body.source, 60),
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
