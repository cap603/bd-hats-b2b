/**
 * GET /api/metrics — aggregated, daily-fresh website KPIs for the JUNYANG workbench.
 *
 * Data sources (read-only service account):
 *   - GA4 Data API  : 28-day + previous-28-day totals, event counts, sources, pages, realtime
 *   - Search Console: clicks / impressions / CTR / position + top queries & pages
 *
 * Auth: GOOGLE_SERVICE_ACCOUNT_JSON (full JSON) OR
 *       GA4_SERVICE_ACCOUNT_EMAIL + GA4_SERVICE_ACCOUNT_PRIVATE_KEY
 * Config: GA4_PROPERTY_ID (required), GSC_SITE_URL (optional, e.g. "sc-domain:bdjunyang.com")
 *
 * Whenever a credential is missing this endpoint degrades gracefully with
 * { ok: true, configured: false } — never throws a 500 at the browser.
 */

import { NextRequest, NextResponse } from "next/server";
import {
  getServiceAccount,
  getGoogleAccessToken,
  ga4RunReport,
  ga4RunRealtime,
  gscSearchAnalytics,
  describeGoogleError,
  GA_SCOPE,
  GSC_SCOPE,
  type GscRow,
} from "../../lib/google-metrics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 15 * 60 * 1000;
let cache: { at: number; payload: unknown } | null = null;

type Stat = { value: number; prev: number | null; deltaPct: number | null };

function stat(cur: number, prev: number | null): Stat {
  let deltaPct: number | null = null;
  if (prev != null && prev !== 0) {
    deltaPct = Math.round(((cur - prev) / prev) * 1000) / 10;
  }
  return { value: round(cur), prev: prev == null ? null : round(prev), deltaPct };
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

function num(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function ymd(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * 86400000).toISOString().slice(0, 10);
}

function corsHeaders(req: NextRequest): Record<string, string> {
  const env = process.env.METRICS_ALLOWED_ORIGINS;
  const origin = req.headers.get("origin");
  let allow = "*";
  if (env && env.trim()) {
    const list = env.split(",").map((s) => s.trim()).filter(Boolean);
    allow = origin && list.includes(origin) ? origin : list[0] || "*";
  }
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
    "Cache-Control": "no-store",
  };
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(req) });
}

/* ---------------- GA4 query builders ---------------- */

const GA_RANGE = { startDate: "28daysAgo", endDate: "yesterday" };
const GA_PREV = { startDate: "56daysAgo", endDate: "29daysAgo" };

const TOTAL_METRICS = [
  "activeUsers",
  "sessions",
  "newUsers",
  "engagementRate",
  "averageSessionDuration",
  "screenPageViews",
  "totalUsers",
];

const TRACKED_EVENTS = [
  "whatsapp_click",
  "inquiry_submit",
  "ai_referral_session",
  "landing_direct_answer",
  "toc_click",
  "form_start",
  "form_submit",
];

const AI_SOURCE_RE = /chatgpt|openai|perplexity|gemini|claude|copilot|doubao|bard/i;

function totalsPayload(range: { startDate: string; endDate: string }) {
  return {
    dateRanges: [range],
    metrics: TOTAL_METRICS.map((name) => ({ name })),
  };
}

function eventsPayload(range: { startDate: string; endDate: string }) {
  return {
    dateRanges: [range],
    dimensions: [{ name: "eventName" }],
    metrics: [{ name: "eventCount" }],
    dimensionFilter: {
      filter: {
        fieldName: "eventName",
        inListFilter: { values: TRACKED_EVENTS },
      },
    },
    limit: 50,
  };
}

function sourcesPayload() {
  return {
    dateRanges: [GA_RANGE],
    dimensions: [{ name: "sessionSource" }],
    metrics: [{ name: "sessions" }, { name: "activeUsers" }],
    orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
    limit: 12,
  };
}

function pagesPayload() {
  return {
    dateRanges: [GA_RANGE],
    dimensions: [{ name: "pagePath" }],
    metrics: [
      { name: "sessions" },
      { name: "engagementRate" },
      { name: "averageSessionDuration" },
    ],
    orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
    limit: 24,
  };
}

type Ga4Rows = { rows?: { dimensionValues?: { value?: string }[]; metricValues?: { value?: string }[] }[] };

function metricAt(rows: Ga4Rows | undefined, rowIdx: number, metricIdx: number): number {
  const row = rows?.rows?.[rowIdx];
  return num(row?.metricValues?.[metricIdx]?.value);
}

function parseTotals(rows: Ga4Rows | undefined) {
  return {
    activeUsers: metricAt(rows, 0, 0),
    sessions: metricAt(rows, 0, 1),
    newUsers: metricAt(rows, 0, 2),
    engagementRate: metricAt(rows, 0, 3),
    avgSessionDuration: metricAt(rows, 0, 4),
    screenPageViews: metricAt(rows, 0, 5),
    totalUsers: metricAt(rows, 0, 6),
  };
}

function parseEvents(rows: Ga4Rows | undefined): Record<string, number> {
  const out: Record<string, number> = {};
  const list = rows?.rows || [];
  for (const r of list) {
    const name = r?.dimensionValues?.[0]?.value;
    if (name) out[name] = num(r?.metricValues?.[0]?.value);
  }
  return out;
}

function parseSources(rows: Ga4Rows | undefined) {
  const list = rows?.rows || [];
  return list
    .map((r) => ({
      source: r?.dimensionValues?.[0]?.value || "(unknown)",
      sessions: num(r?.metricValues?.[0]?.value),
      activeUsers: num(r?.metricValues?.[1]?.value),
    }))
    .filter((x) => x.source !== "(not set)");
}

function parsePages(rows: Ga4Rows | undefined) {
  const list = rows?.rows || [];
  return list.map((r) => ({
    page: r?.dimensionValues?.[0]?.value || "/",
    sessions: num(r?.metricValues?.[0]?.value),
    engagementRatePct: round(num(r?.metricValues?.[1]?.value) * 100),
    avgSessionDuration: round(num(r?.metricValues?.[2]?.value)),
  }));
}

/* ---------------- GSC ---------------- */

function parseGscTotals(resp: { rows?: GscRow[] } | null) {
  const row = resp?.rows?.[0];
  if (!row) return { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  return {
    clicks: num(row.clicks),
    impressions: num(row.impressions),
    ctr: num(row.ctr),
    position: num(row.position),
  };
}

function parseGscRows(resp: { rows?: GscRow[] } | null, keyLabel: "query" | "page") {
  const list = resp?.rows || [];
  return list.map((r) => ({
    [keyLabel]: r.keys?.[0] || "",
    clicks: num(r.clicks),
    impressions: num(r.impressions),
    ctrPct: round(num(r.ctr) * 100),
    position: round(num(r.position)),
  }));
}

/* ---------------- route ---------------- */

export async function GET(req: NextRequest) {
  const headers = corsHeaders(req);
  const fresh = req.nextUrl.searchParams.get("fresh") === "1";

  /* 1. config check — degrade gracefully */
  const sa = getServiceAccount();
  const propertyId = (process.env.GA4_PROPERTY_ID || "").trim();
  const siteUrl = (process.env.GSC_SITE_URL || "").trim();

  if (!sa || !propertyId) {
    const reasons: string[] = [];
    if (!sa) reasons.push("缺少 Google 服务账号（GOOGLE_SERVICE_ACCOUNT_JSON）");
    if (!propertyId) reasons.push("缺少 GA4_PROPERTY_ID");
    return NextResponse.json(
      {
        ok: true,
        configured: false,
        generatedAt: new Date().toISOString(),
        reason: reasons.join("；"),
        ga4: null,
        gsc: null,
      },
      { headers }
    );
  }

  /* 2. cache */
  if (!fresh && cache && Date.now() - cache.at < CACHE_TTL_MS) {
    return NextResponse.json({ ...(cache.payload as object), source: "cache" }, { headers });
  }

  const errors: string[] = [];

  /* 3. fetch GA4 + GSC in parallel, tolerate partial failure */
  let token: string;
  try {
    token = await getGoogleAccessToken(sa, GA_SCOPE);
  } catch (e) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        generatedAt: new Date().toISOString(),
        reason: describeGoogleError(e),
        ga4: null,
        gsc: null,
      },
      { headers }
    );
  }

  const [curTotalsR, prevTotalsR, curEventsR, prevEventsR, sourcesR, pagesR, realtimeR] =
    await Promise.allSettled([
      ga4RunReport(token, propertyId, totalsPayload(GA_RANGE)),
      ga4RunReport(token, propertyId, totalsPayload(GA_PREV)),
      ga4RunReport(token, propertyId, eventsPayload(GA_RANGE)),
      ga4RunReport(token, propertyId, eventsPayload(GA_PREV)),
      ga4RunReport(token, propertyId, sourcesPayload()),
      ga4RunReport(token, propertyId, pagesPayload()),
      ga4RunRealtime(token, propertyId),
    ]);

  function unwrap<T>(r: PromiseSettledResult<T>, label: string): T | null {
    if (r.status === "fulfilled") return r.value as T;
    errors.push(`${label}: ${describeGoogleError(r.reason)}`);
    return null;
  }

  const curTotals = unwrap(curTotalsR, "GA4 总览");
  const prevTotals = unwrap(prevTotalsR, "GA4 上期总览");
  const curEvents = unwrap(curEventsR, "GA4 事件");
  const prevEvents = unwrap(prevEventsR, "GA4 上期事件");
  const sources = unwrap(sourcesR, "GA4 来源");
  const pages = unwrap(pagesR, "GA4 页面");
  const realtime = unwrap(realtimeR, "GA4 实时");

  const c = parseTotals(curTotals as Ga4Rows);
  const p = parseTotals(prevTotals as Ga4Rows);
  const ev = parseEvents(curEvents as Ga4Rows);
  const evPrev = parseEvents(prevEvents as Ga4Rows);

  const sourcesList = parseSources(sources as Ga4Rows);
  const pagesList = parsePages(pages as Ga4Rows);
  const aiSessions = sourcesList
    .filter((s) => AI_SOURCE_RE.test(s.source))
    .reduce((acc, s) => acc + s.sessions, 0);

  /* realtime active users */
  let realtimeActive: number | null = null;
  try {
    realtimeActive = metricAt(realtime as Ga4Rows, 0, 0);
  } catch {
    realtimeActive = null;
  }

  /* derived conversion metrics */
  const inquiryCur = ev["inquiry_submit"] || 0;
  const inquiryPrev = evPrev["inquiry_submit"] || 0;
  const waCur = ev["whatsapp_click"] || 0;
  const waPrev = evPrev["whatsapp_click"] || 0;

  const inquiryRateCur = c.activeUsers ? (inquiryCur / c.activeUsers) * 100 : 0;
  const inquiryRatePrev = p.activeUsers ? (inquiryPrev / p.activeUsers) * 100 : null;
  const waRateCur = c.sessions ? (waCur / c.sessions) * 100 : 0;
  const waRatePrev = p.sessions ? (waPrev / p.sessions) * 100 : null;
  const aiShareCur = c.sessions ? (aiSessions / c.sessions) * 100 : 0;

  /* event stats with deltas */
  const eventsOut: Record<string, Stat> = {};
  for (const name of TRACKED_EVENTS) {
    eventsOut[name] = stat(ev[name] || 0, prevEvents ? evPrev[name] || 0 : null);
  }

  const ga4 = {
    activeUsers: stat(c.activeUsers, p.activeUsers),
    sessions: stat(c.sessions, p.sessions),
    newUsers: stat(c.newUsers, p.newUsers),
    engagementRatePct: stat(round(c.engagementRate * 100), round(p.engagementRate * 100)),
    avgSessionDuration: stat(c.avgSessionDuration, p.avgSessionDuration),
    screenPageViews: stat(c.screenPageViews, p.screenPageViews),
    totalUsers: stat(c.totalUsers, p.totalUsers),
    events: eventsOut,
    sources: sourcesList,
    pages: pagesList,
    realtimeActiveUsers: realtimeActive,
    derived: {
      inquiryRatePct: stat(inquiryRateCur, inquiryRatePrev),
      whatsappClickRatePct: stat(waRateCur, waRatePrev),
      aiSessionSharePct: stat(aiShareCur, null),
    },
  };

  /* 4. GSC */
  let gsc: unknown = null;
  if (siteUrl) {
    try {
      const gscToken = await getGoogleAccessToken(sa, GSC_SCOPE);
      const gscEnd = 3;
      const gscSpan = 28;
      const curRange = { startDate: ymd(gscEnd + gscSpan - 1), endDate: ymd(gscEnd) };
      const prevRange = { startDate: ymd(gscEnd + 2 * gscSpan - 1), endDate: ymd(gscEnd + gscSpan) };

      const [curR, prevR, queriesR, gscPagesR] = await Promise.allSettled([
        gscSearchAnalytics(gscToken, siteUrl, { ...curRange }),
        gscSearchAnalytics(gscToken, siteUrl, { ...prevRange }),
        gscSearchAnalytics(gscToken, siteUrl, { ...curRange, dimensions: ["query"], rowLimit: 20 }),
        gscSearchAnalytics(gscToken, siteUrl, { ...curRange, dimensions: ["page"], rowLimit: 20 }),
      ]);

      const curG = curR.status === "fulfilled" ? parseGscTotals(curR.value as { rows?: GscRow[] }) : null;
      const prevG =
        prevR.status === "fulfilled" ? parseGscTotals(prevR.value as { rows?: GscRow[] }) : null;
      if (!curG && curR.status === "rejected") errors.push(`GSC 汇总: ${describeGoogleError(curR.reason)}`);

      const queries = queriesR.status === "fulfilled" ? parseGscRows(queriesR.value as { rows?: GscRow[] }, "query") : [];
      const gscPages =
        gscPagesR.status === "fulfilled" ? parseGscRows(gscPagesR.value as { rows?: GscRow[] }, "page") : [];

      if (curG) {
        gsc = {
          clicks: stat(curG.clicks, prevG?.clicks ?? null),
          impressions: stat(curG.impressions, prevG?.impressions ?? null),
          ctrPct: stat(round(curG.ctr * 100), prevG ? round(prevG.ctr * 100) : null),
          position: stat(curG.position, prevG?.position ?? null),
          topQueries: queries,
          topPages: gscPages,
          range: curRange,
        };
      } else {
        errors.push("GSC 暂无可读数据");
      }
    } catch (e) {
      errors.push(`GSC: ${describeGoogleError(e)}`);
    }
  } else {
    errors.push("GSC 站点未配置（GSC_SITE_URL）");
  }

  const payload = {
    ok: true,
    configured: true,
    source: "live",
    generatedAt: new Date().toISOString(),
    range: {
      days: 28,
      ga4: { start: GA_RANGE.startDate, end: GA_RANGE.endDate, prevStart: GA_PREV.startDate, prevEnd: GA_PREV.endDate },
      gsc: gsc ? (gsc as { range?: unknown }).range : null,
    },
    ga4,
    gsc,
    errors,
  };

  cache = { at: Date.now(), payload };
  return NextResponse.json(payload, { headers });
}
