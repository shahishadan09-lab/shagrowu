import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// 5 requests/hour/IP on the contact endpoint, per Security review §7.
// @vercel/kv is deprecated (Vercel now points to Upstash Redis directly) —
// using @upstash/redis with the same KV_REST_API_* env vars Vercel's
// integration already provisions, so no env var renaming is needed.
//
// Lazily constructed on first use rather than at module scope: constructing
// with an empty-string URL at import time produces a cryptic failure deep
// inside the Upstash client on first call instead of a clear error pointing
// at the actual missing env var.
let limiterInstance: Ratelimit | null = null;

function getRateLimiter(): Ratelimit {
  if (limiterInstance) return limiterInstance;

  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    throw new Error(
      "Missing KV_REST_API_URL or KV_REST_API_TOKEN env vars — rate limiting cannot be enforced."
    );
  }

  limiterInstance = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    prefix: "ratelimit:contact",
  });

  return limiterInstance;
}

export const contactRateLimiter = {
  limit: (identifier: string) => getRateLimiter().limit(identifier),
};

export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0]?.trim() ?? "unknown";
  return headers.get("x-real-ip") ?? "unknown";
}
