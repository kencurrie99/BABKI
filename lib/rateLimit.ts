// Lightweight in-memory rate limiter. Best-effort per server instance — good
// enough to protect a public demo that calls a paid API. For production-grade
// limits across many instances, back this with Redis/Upstash.

type Entry = { count: number; resetAt: number };

const store = new Map<string, Entry>();

export type RateResult = { ok: boolean; remaining: number; resetAt: number };

export function rateLimit(
  key: string,
  opts?: { limit?: number; windowMs?: number }
): RateResult {
  const limit = opts?.limit ?? 8;
  const windowMs = opts?.windowMs ?? 10 * 60 * 1000;
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { ok: true, remaining: limit - 1, resetAt };
  }

  if (entry.count >= limit) {
    return { ok: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  return { ok: true, remaining: limit - entry.count, resetAt: entry.resetAt };
}
