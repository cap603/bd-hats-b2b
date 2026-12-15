/**
 * Minimal Google API client for the BD Hats metrics workbench.
 *
 * Uses a Google service account (JSON or email + private key env vars) to sign
 * an OAuth2 JWT and call:
 *   - GA4 Data API (runReport / runRealtimeReport)
 *   - Search Console API (searchanalytics/query)
 *
 * No external npm dependency: Node's built-in crypto handles the RS256 signing.
 * Every failure is mapped to a short, non-secret error string.
 */

import crypto from "crypto";

export interface ServiceAccount {
  client_email: string;
  private_key: string;
}

export const GA_SCOPE = "https://www.googleapis.com/auth/analytics.readonly";
export const GSC_SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

/** Resolve a service account from env (either full JSON or split email + key). */
export function getServiceAccount(): ServiceAccount | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (raw && raw.trim()) {
    try {
      const j = JSON.parse(raw);
      if (j && j.client_email && j.private_key) {
        return {
          client_email: String(j.client_email),
          private_key: String(j.private_key).replace(/\\n/g, "\n"),
        };
      }
    } catch {
      /* fall through to split vars */
    }
  }
  const email = process.env.GA4_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GA4_SERVICE_ACCOUNT_PRIVATE_KEY;
  if (email && key) {
    return { client_email: email.trim(), private_key: key.replace(/\\n/g, "\n") };
  }
  return null;
}

function b64url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

interface TokenEntry {
  token: string;
  exp: number;
}

const tokenCache: Record<string, TokenEntry | undefined> = {};

/**
 * Exchange a service-account JWT for a Google OAuth2 access token.
 * Caches per scope for ~55 minutes to avoid re-signing every request.
 */
export async function getGoogleAccessToken(sa: ServiceAccount, scope: string): Promise<string> {
  const cached = tokenCache[scope];
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;

  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );

  let assertion: string;
  try {
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(`${header}.${payload}`);
    signer.end();
    const sig = signer.sign(sa.private_key);
    assertion = `${header}.${payload}.${b64url(sig)}`;
  } catch {
    throw new Error("SERVICE_ACCOUNT_KEY_INVALID");
  }

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }).toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GOOGLE_TOKEN_${res.status}${text.includes("invalid_grant") ? "_INVALID_GRANT" : ""}`);
  }

  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) throw new Error("GOOGLE_TOKEN_EMPTY");

  const expiresIn = typeof data.expires_in === "number" ? data.expires_in : 3600;
  tokenCache[scope] = { token: data.access_token, exp: Date.now() + expiresIn * 1000 };
  return data.access_token;
}

/** Human-friendly, non-secret error description for API/HTTP failures. */
export function describeGoogleError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes("SERVICE_ACCOUNT_KEY_INVALID")) return "服务账号私钥格式无效（检查换行是否保留）";
  if (msg.includes("_INVALID_GRANT")) return "服务账号凭证被拒绝（确认服务账号未被删除）";
  if (msg.includes("GOOGLE_TOKEN_401")) return "Google 认证失败（检查服务账号）";
  if (msg.includes("HTTP 401") || msg.includes("HTTP 403")) {
    return "权限不足（确认服务账号已加入 GA4 属性 / Search Console 站点）";
  }
  if (msg.includes("HTTP 404")) return "属性 ID 或站点地址不正确";
  if (msg.includes("HTTP 429")) return "Google API 配额暂时超限，稍后重试";
  if (msg.includes("HTTP 400")) return "查询参数被拒绝（检查 GA4 属性 ID / GSC 站点格式）";
  if (msg.includes("GOOGLE_TOKEN_")) return "Google 认证失败";
  return "Google API 暂时不可用";
}

interface Ga4Response {
  rows?: { dimensionValues?: { value?: string }[]; metricValues?: { value?: string }[] }[];
}

/** Run a GA4 Data API report. Throws on HTTP error. */
export async function ga4RunReport(
  token: string,
  propertyId: string,
  payload: Record<string, unknown>
): Promise<Ga4Response> {
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(
    propertyId
  )}:runReport`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`GA4 HTTP ${res.status}`);
  return (await res.json()) as Ga4Response;
}

/** GA4 realtime report (last 30 minutes) — active users right now. */
export async function ga4RunRealtime(
  token: string,
  propertyId: string,
  metrics: string[] = ["activeUsers"]
): Promise<Ga4Response> {
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(
    propertyId
  )}:runRealtimeReport`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ metrics: metrics.map((name) => ({ name })) }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`GA4 HTTP ${res.status}`);
  return (await res.json()) as Ga4Response;
}

export interface GscRow {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
}

export interface GscResponse {
  rows?: GscRow[];
}

/** Query Search Console search analytics for a site property. */
export async function gscSearchAnalytics(
  token: string,
  siteUrl: string,
  payload: Record<string, unknown>
): Promise<GscResponse> {
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    siteUrl
  )}/searchAnalytics/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`GSC HTTP ${res.status}`);
  return (await res.json()) as GscResponse;
}
