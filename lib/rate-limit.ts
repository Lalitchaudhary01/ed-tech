/**
 * Production-compatible rate limiting & duplicate submission protection.
 * Uses Upstash Redis REST API when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
 * are configured, with graceful fallback to bounded in-memory Maps for local/single-node runs.
 */

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SEC = 60 * 60; // 1 hour
const DUPLICATE_WINDOW_SEC = 10 * 60; // 10 minutes

const memoryRateBuckets = new Map<string, number[]>();
const memoryDedupeMap = new Map<string, { id: string; expiresAt: number }>();

function getUpstashConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL ?? "").trim().replace(/\/$/, "");
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN ?? "").trim();
  return url && token ? { url, token } : null;
}

export function extractClientIp(headers: Headers): string {
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp && /^[a-fA-F0-9.:]{3,45}$/.test(realIp)) return realIp;

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim() ?? "";
    if (/^[a-fA-F0-9.:]{3,45}$/.test(first)) return first;
  }

  return "local";
}

function hashKey(raw: string): string {
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export async function checkIpRateLimit(
  ip: string,
): Promise<{ limited: boolean; backend: "upstash" | "memory" }> {
  const now = Date.now();
  const cfg = getUpstashConfig();
  const key = `disha:rl:${hashKey(ip)}`;

  if (cfg) {
    try {
      const res = await fetch(`${cfg.url}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, RATE_LIMIT_WINDOW_SEC, "NX"],
        ]),
        signal: AbortSignal.timeout(2500),
      });
      if (res.ok) {
        const results = (await res.json()) as Array<{ result?: number }>;
        const count = Number(results?.[0]?.result ?? 0);
        return { limited: count > RATE_LIMIT_MAX, backend: "upstash" };
      }
    } catch {
      /* graceful fallback to memory limiter */
    }
  }

  if (memoryRateBuckets.size > 500) {
    const windowMs = RATE_LIMIT_WINDOW_SEC * 1000;
    for (const [k, timestamps] of memoryRateBuckets.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) memoryRateBuckets.delete(k);
      else memoryRateBuckets.set(k, fresh);
    }
  }

  const windowMs = RATE_LIMIT_WINDOW_SEC * 1000;
  const recent = (memoryRateBuckets.get(ip) ?? []).filter((ts) => now - ts < windowMs);
  if (recent.length >= RATE_LIMIT_MAX) {
    memoryRateBuckets.set(ip, recent);
    return { limited: true, backend: "memory" };
  }
  recent.push(now);
  memoryRateBuckets.set(ip, recent);
  return { limited: false, backend: "memory" };
}

export async function checkAndMarkDuplicate(
  fingerprint: string,
  candidateLeadId: string,
): Promise<{ duplicate: boolean; existingId?: string }> {
  const now = Date.now();
  const cfg = getUpstashConfig();
  const key = `disha:dup:${hashKey(fingerprint)}`;

  if (cfg) {
    try {
      const getRes = await fetch(`${cfg.url}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${cfg.token}` },
        signal: AbortSignal.timeout(2000),
      });
      if (getRes.ok) {
        const body = (await getRes.json()) as { result?: string | null };
        if (body.result) {
          return { duplicate: true, existingId: body.result };
        }
      }
      await fetch(`${cfg.url}/set/${encodeURIComponent(key)}/${encodeURIComponent(candidateLeadId)}/EX/${DUPLICATE_WINDOW_SEC}/NX`, {
        method: "POST",
        headers: { Authorization: `Bearer ${cfg.token}` },
        signal: AbortSignal.timeout(2000),
      });
      return { duplicate: false };
    } catch {
      /* graceful fallback */
    }
  }

  if (memoryDedupeMap.size > 500) {
    for (const [k, v] of memoryDedupeMap.entries()) {
      if (v.expiresAt <= now) memoryDedupeMap.delete(k);
    }
  }

  const existing = memoryDedupeMap.get(key);
  if (existing && existing.expiresAt > now) {
    return { duplicate: true, existingId: existing.id };
  }

  memoryDedupeMap.set(key, {
    id: candidateLeadId,
    expiresAt: now + DUPLICATE_WINDOW_SEC * 1000,
  });
  return { duplicate: false };
}
