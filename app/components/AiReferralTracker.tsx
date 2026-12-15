"use client";

import { useEffect } from "react";
import { getAiSource } from "../lib/attribution";

/**
 * Fires once per page load when the visitor arrived from an AI assistant.
 * Sends a GA4 event (ai_referral_session) plus a first-party server ping so
 * AI-sourced traffic can be measured even before GA4 ID is configured.
 * Session-scoped via sessionStorage to avoid duplicate events on client nav.
 */
export function AiReferralTracker() {
  useEffect(() => {
    const source = getAiSource();
    if (!source) return;

    try {
      if (sessionStorage.getItem("ai_referral_fired") === source) return;
      sessionStorage.setItem("ai_referral_fired", source);
    } catch {
      // sessionStorage may be blocked; still fire the event
    }

    // GA4 event
    if ((window as any).gtag) {
      try {
        (window as any).gtag("event", "ai_referral_session", {
          source,
          page_location: window.location.href,
        });
      } catch {
        // non-blocking
      }
    }

    // First-party server ping (recorded in Vercel logs / DingTalk if enabled)
    try {
      fetch("/api/inquiry/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "ai_referral_session",
          source,
          page: window.location.pathname + window.location.search,
          referrer: document.referrer,
          timestamp: new Date().toISOString(),
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // non-blocking
    }
  }, []);

  return null;
}
