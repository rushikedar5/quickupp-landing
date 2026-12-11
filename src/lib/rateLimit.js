// Simple fixed-window rate limiter, kept in memory.
// Enough to stop someone hammering the form from one IP. On a multi-instance or
// serverless deployment each instance has its own memory, so for production scale
// swap this for a shared store (e.g. Redis / Upstash) with the same interface.

const buckets = new Map();
let lastSweep = 0;

// Drops expired buckets at most once a minute, so memory doesn't grow with every IP ever seen.
function sweep(now) {
  if (now - lastSweep < 60 * 1000) return;
  lastSweep = now;
  for (const [key, b] of buckets) if (now > b.resetAt) buckets.delete(key);
}

export function rateLimit(key, { limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  sweep(now);
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (bucket.count >= limit) {
    return { ok: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  bucket.count += 1;
  return { ok: true, remaining: limit - bucket.count };
}

export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}
