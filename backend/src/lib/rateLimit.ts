import type { Request } from "express";

// Fixed-window in-memory rate limiter. Each server instance keeps its own counts,
// so replace with a shared store (for example Redis) when running multiple instances.
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

export function resetRateLimits(): void {
  hits.clear();
}

export function clientIp(req: Request): string | null {
  const forwarded = req.header("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || null;
  const realIp = req.header("x-real-ip");
  if (realIp) return realIp;
  return req.ip || null;
}
