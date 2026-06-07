import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rateLimit";
import { generateOutreach, type OutreachInput } from "@/lib/anthropic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function getIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function clean(v: unknown, max = 800): string {
  return String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = Number(process.env.DEMO_RATE_LIMIT) || 8;
  const rl = rateLimit(`generate:${ip}`, { limit, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "You've hit the demo limit. Try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const input: OutreachInput = {
    prospectName: clean(body.prospectName, 120),
    prospectCompany: clean(body.prospectCompany, 160),
    prospectRole: clean(body.prospectRole, 160),
    context: clean(body.context, 1000),
    yourName: clean(body.yourName, 120),
    yourCompany: clean(body.yourCompany, 160),
    offer: clean(body.offer, 1000),
    cta: clean(body.cta, 240),
    tone: clean(body.tone, 60) || "Friendly, professional",
    language: clean(body.language, 40) || "English",
  };

  // The two things that actually matter for a useful email.
  if (!input.prospectCompany || !input.offer) {
    return NextResponse.json(
      { ok: false, error: "Please fill in at least the prospect's company and what you offer." },
      { status: 400 }
    );
  }

  try {
    const outcome = await generateOutreach(input);
    return NextResponse.json({
      ok: true,
      usedAI: outcome.usedAI,
      notice: outcome.notice ?? null,
      result: outcome.result,
    });
  } catch (err) {
    console.error("[/api/generate] unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong generating your email. Please try again." },
      { status: 500 }
    );
  }
}
