// Harbor comments worker.
// POST /comment  {message, name?, page?, website?}  -> sends the comment to Telegram
// GET  /health   -> {ok:true} once the bot is fully set up (the box on Harbor only shows then)
// GET  /chat-id  -> setup helper: after you message your bot, shows your chat id.
//                   Only works while TELEGRAM_CHAT_ID is not set yet.

const ALLOWED_ORIGINS = ["https://harborapps.github.io"];
const MAX_MESSAGE = 1000;
const MAX_NAME = 60;
const COOLDOWN_SECONDS = 30; // one comment per visitor every 30 seconds

function cors(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors(origin) },
  });
}

function clean(text, max) {
  return String(text || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

async function tooSoon(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = new Request("https://harbor-comments.cooldown/" + encodeURIComponent(ip));
  const cache = caches.default;
  if (await cache.match(key)) return true;
  await cache.put(key, new Response("1", { headers: { "Cache-Control": `max-age=${COOLDOWN_SECONDS}` } }));
  return false;
}

async function telegram(env, method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload || {}),
  });
  return res.json();
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });

    if (url.pathname === "/health") {
      return json({ ok: Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) }, 200, origin);
    }

    if (url.pathname === "/chat-id") {
      if (!env.TELEGRAM_BOT_TOKEN) return new Response("Add the TELEGRAM_BOT_TOKEN secret first.", { status: 400 });
      if (env.TELEGRAM_CHAT_ID) return new Response("Already set up. This helper is turned off.", { status: 403 });
      const data = await telegram(env, "getUpdates");
      const chats = [...new Set((data.result || []).map(u => u.message && u.message.chat && u.message.chat.id).filter(Boolean))];
      return new Response(
        chats.length
          ? "Your chat id: " + chats.join(", ") + "\nAdd it in Cloudflare as the TELEGRAM_CHAT_ID secret."
          : "No messages found. Open your bot in Telegram, send it any message, then reload this page.",
        { headers: { "Content-Type": "text/plain; charset=utf-8" } },
      );
    }

    if (url.pathname === "/comment" && request.method === "POST") {
      if (!ALLOWED_ORIGINS.includes(origin)) return json({ ok: false, error: "Not allowed." }, 403, origin);
      if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return json({ ok: false, error: "Comments are not set up yet." }, 503, origin);

      let body;
      try { body = await request.json(); } catch { return json({ ok: false, error: "Bad request." }, 400, origin); }

      // Honeypot: real people never fill the hidden "website" field.
      if (body.website) return json({ ok: true }, 200, origin);

      const message = clean(body.message, MAX_MESSAGE);
      const name = clean(body.name, MAX_NAME);
      const page = clean(body.page, 120);
      if (message.length < 2) return json({ ok: false, error: "Please write a comment first." }, 400, origin);
      if (await tooSoon(request)) return json({ ok: false, error: "Please wait a moment before sending another." }, 429, origin);

      const text = `💬 New Harbor comment\nFrom: ${name || "Anonymous"}\nPage: ${page || "Harbor"}\n\n${message}`;
      const sent = await telegram(env, "sendMessage", { chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true });
      if (!sent.ok) return json({ ok: false, error: "Couldn't send right now. Please try again later." }, 502, origin);
      return json({ ok: true }, 200, origin);
    }

    return new Response("Harbor comments", { status: 404 });
  },
};
