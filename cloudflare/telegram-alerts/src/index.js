const corsHeaders = origin => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin"
});

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.ALLOWED_ORIGIN || "";
    if (!allowedOrigin || origin !== allowedOrigin) {
      return new Response("Forbidden", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(allowedOrigin) });
    }
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: corsHeaders(allowedOrigin) });
    }
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return new Response("Unsupported media type", { status: 415, headers: corsHeaders(allowedOrigin) });
    }
    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      return new Response("Notification service is not configured", { status: 503, headers: corsHeaders(allowedOrigin) });
    }

    let payload;
    try {
      const raw = await request.text();
      if (raw.length > 2000) throw new Error("Payload too large");
      payload = JSON.parse(raw);
    } catch {
      return new Response("Invalid request", { status: 400, headers: corsHeaders(allowedOrigin) });
    }

    const labels = {
      view: "CV PAGE VIEWED",
      download_intent: "CV DOWNLOAD / PRINT REQUESTED"
    };
    const label = labels[payload.type];
    if (!label) return new Response("Invalid event", { status: 400, headers: corsHeaders(allowedOrigin) });

    const safePath = typeof payload.path === "string" ? payload.path.slice(0, 160) : "/";
    let referrer = "Direct / unavailable";
    try {
      if (typeof payload.referrer === "string" && payload.referrer) {
        referrer = new URL(payload.referrer).origin.slice(0, 160);
      }
    } catch {}

    const b = payload.browser && typeof payload.browser === "object" ? payload.browser : {};
    const clean = (v, max = 180) => typeof v === "string" ? v.replace(/[\\r\\n]/g, " ").slice(0, max) : "Unavailable";
    const ip = request.headers.get("CF-Connecting-IP") || "Unavailable";
    const message = [
      "🔔 CV ACTIVITY ALERT",
      label,
      "Time (UTC): " + new Date().toISOString(),
      "Page: " + safePath,
      "Referrer: " + referrer,
      "",
      "BROWSER / VISITOR CONTEXT",
      "IP address: " + ip,
      "Browser: " + clean(b.userAgent, 350),
      "Platform: " + clean(b.platform, 80),
      "Language: " + clean(Array.isArray(b.languages) ? b.languages.join(", ") : b.language, 100),
      "Timezone: " + clean(b.timezone, 80),
      "Screen: " + clean(b.screen, 40),
      "Viewport: " + clean(b.viewport, 40)
    ].join("\n");

    const telegramResponse = await fetch(
      "https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: message, disable_web_page_preview: true })
      }
    );

    if (!telegramResponse.ok) {
      return new Response("Notification delivery failed", { status: 502, headers: corsHeaders(allowedOrigin) });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders(allowedOrigin), "Content-Type": "application/json" }
    });
  }
};