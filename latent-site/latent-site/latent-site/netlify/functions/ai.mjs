// Latent: server function that lets the public site talk to Claude.
// Your API key stays here on the server (set ANTHROPIC_API_KEY in Netlify). Visitors never see it.

const MODELS = { default: "claude-haiku-5-5", complex: "claude-sonnet-5-5" }; // cheap by default
const TOOL_NAMES = new Set(["calculator", "tokenize", "lookup_fact"]);
const PER_HOUR = Number(process.env.LATENT_PER_HOUR || 30);   // requests per visitor per hour
const MAX_TOKENS = 600;                                         // longest answer allowed
const MAX_CHARS = 60000;                                        // biggest request allowed
const hits = new Map();

const SYSTEM = `You are part of Latent, a free educational website that teaches students about artificial intelligence.
Be accurate, kind and age-appropriate. Keep replies short unless the request asks for detail. Use plain text without markdown.
Stay on educational topics. Decline requests that are harmful or unsuitable for students.
Never ask for personal information. If a student seems upset or unsafe, tell them to talk to a trusted adult, and in the U.S. they can call or text 988.`;

const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  if (list.length >= PER_HOUR) { hits.set(ip, list); return true; }
  list.push(now); hits.set(ip, list); return false;
}

function cleanMessages(msgs) {
  if (!Array.isArray(msgs) || !msgs.length || msgs.length > 30) return null;
  const okBlock = b => b && typeof b === "object" && ["text", "tool_use", "tool_result", "thinking", "redacted_thinking"].includes(b.type);
  for (const m of msgs) {
    if (!m || !["user", "assistant"].includes(m.role)) return null;
    if (typeof m.content === "string") continue;
    if (!Array.isArray(m.content) || !m.content.every(okBlock)) return null;
  }
  return msgs;
}

export default async (req, context) => {
  const key = process.env.ANTHROPIC_API_KEY;
  if (req.method === "GET") return json({ ok: true, configured: !!key });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!key) return json({ error: "not_configured" }, 503);

  const origin = req.headers.get("origin");
  if (origin) { try { if (new URL(origin).host !== new URL(req.url).host) return json({ error: "forbidden" }, 403); } catch { return json({ error: "forbidden" }, 403); } }

  const ip = (context && context.ip) || req.headers.get("x-nf-client-connection-ip") || "unknown";
  if (limited(ip)) return json({ error: "rate_limited" }, 429);

  const raw = await req.text();
  if (raw.length > MAX_CHARS) return json({ error: "too_large" }, 413);
  let body; try { body = JSON.parse(raw); } catch { return json({ error: "bad_json" }, 400); }

  const messages = cleanMessages(body.messages);
  if (!messages) return json({ error: "bad_messages" }, 400);
  const tools = Array.isArray(body.tools) ? body.tools.filter(t => t && TOOL_NAMES.has(t.name)).map(t => ({ name: t.name, description: String(t.description || "").slice(0, 500), input_schema: t.input_schema || { type: "object", properties: {} } })) : [];

  const payload = { model: MODELS[body.tier === "complex" ? "complex" : "default"], max_tokens: MAX_TOKENS, system: SYSTEM, messages };
  if (tools.length) payload.tools = tools;

  let r;
  try {
    r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" }, body: JSON.stringify(payload) });
  } catch (e) { console.error("Anthropic fetch failed", e && e.message); return json({ error: "upstream_unreachable" }, 502); }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = data && data.error ? String(data.error.message || data.error.type || "").slice(0, 300) : "";
    console.error("Anthropic API error", r.status, msg);
    return json({ error: r.status === 429 ? "rate_limited" : "upstream_error", status: r.status }, r.status === 429 ? 429 : 502);
  }
  return json({ content: data.content || [], stop_reason: data.stop_reason, model: data.model });
};

export const config = { path: "/api/ai" };
