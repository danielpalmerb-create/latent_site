/* Latent — app: router, views and interactive widgets. Plain script, no build step. */
{
const S = window.SOURCES, LV = window.LEVELS;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let uidN = 0; const uid = p => p + "-" + (++uidN);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ORDER = ["primary", "middle", "high", "university"];
const XR = ["uses", "costs", "choose", "debates"];
const ROUTES = ["home", ...ORDER, ...XR, "mission", "lab", "glossary", "sources"];
let cleanups = [];
const onClean = f => cleanups.push(f);

/* ---------- live Claude (artifact runtime) ---------- */
let LLM = null, llmState = "pending";
/* On your own website (not inside Claude), live AI goes through /api/ai, a server
   function that keeps the API key secret. It mimics the same interface. */
function remoteLLM() {
  const post = async (body, signal) => {
    const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), signal });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: d.error === "rate_limited" ? "rate_limited" : "error", message: d.error || "error" };
    return d;
  };
  return async (input, opts = {}) => {
    let messages = typeof input === "string" ? [{ role: "user", content: input }] : input.map(m => ({ role: m.role, content: m.content }));
    const tools = (opts.tools || []).map(t => ({ name: t.name, description: t.description, input_schema: t.inputSchema || { type: "object", properties: {} } }));
    let text = "";
    for (let step = 0; step < 6; step++) {
      const d = await post({ messages, tools, tier: opts.modelTier === "complex" ? "complex" : "default" }, opts.signal);
      const blocks = d.content || [], said = blocks.filter(b => b.type === "text").map(b => b.text).join("");
      if (said) { text = said; if (opts.onText) opts.onText({ text, delta: said }); }
      const uses = blocks.filter(b => b.type === "tool_use");
      if (d.stop_reason !== "tool_use" || !uses.length) return { text, truncated: d.stop_reason === "max_tokens" };
      const results = [];
      for (const u of uses) {
        const t = (opts.tools || []).find(x => x.name === u.name);
        try { const out = t ? await t.execute(u.input || {}) : { error: "unknown tool" }; results.push({ type: "tool_result", tool_use_id: u.id, content: JSON.stringify(out).slice(0, 4000) }); }
        catch (e) { results.push({ type: "tool_result", tool_use_id: u.id, content: String(e && e.message || e), is_error: true }); }
      }
      messages = [...messages, { role: "assistant", content: blocks }, { role: "user", content: results }];
    }
    return { text, truncated: true };
  };
}
(async () => {
  try { if (window.claude && typeof window.claude.use === "function") LLM = await window.claude.use("sample"); } catch (e) { LLM = null; }
  if (!LLM && /^https?:$/.test(location.protocol) && !/claude\.ai|claudeusercontent/.test(location.hostname)) {
    try { const r = await fetch("/api/ai", { method: "GET" }); const d = await r.json(); if (d && d.configured) LLM = remoteLLM(); } catch (e) {}
  }
  llmState = LLM ? "ready" : "off";
  document.dispatchEvent(new Event("llm-state"));
})();
const llmBadge = () => llmState === "ready" ? `<span class="live">Live: Claude</span>` : llmState === "pending" ? `<span class="off">Connecting to live AI…</span>` : `<span class="off">Runs on your device</span>`;
function watchLLM(el, fn) { const h = () => fn(); document.addEventListener("llm-state", h); onClean(() => document.removeEventListener("llm-state", h)); }

/* ---------- citations ---------- */
function cite(html, used) {
  return html.replace(/\[@(\w+)\]/g, (m, id) => {
    if (!S[id]) return "";
    let i = used.indexOf(id); if (i < 0) { used.push(id); i = used.length - 1; }
    return `<sup class="cite"><button type="button" data-src="${id}" aria-label="Source ${i + 1}: ${esc(S[id].t)}">${i + 1}</button></sup>`;
  });
}
const srcItem = id => { const s = S[id]; return `<li id="src-${id}"><a href="${s.url}" target="_blank" rel="noopener">${esc(s.t)}</a>. ${esc(s.org)}, ${s.y}.</li>`; };
const sourcesBand = used => used.length ? `<section class="band srcs"><div class="wrap"><h2>Sources for this page</h2><p class="intro">Every number and claim above links to one of these. Tap a small number in the text to jump here.</p><ol>${used.map(srcItem).join("")}</ol></div></section>` : "";

/* ---------- views ---------- */
function home() {
  const portals = ORDER.map((k, i) => {
    const L = LV[k];
    return `<a class="portal" href="#${k}" style="--c:${L.hue}">
      <div class="depth" aria-label="Depth ${i + 1} of 4">${[0,1,2,3].map(j => `<b class="${j <= i ? "" : "off"}"></b>`).join("")}</div>
      <span class="age">${L.ages}</span><h3>${L.name}</h3><p>${L.blurb}</p><span class="go">${(() => { const [n, t] = levelProgress(k); return n ? `Continue: ${n} of ${t} learned` : `Start ${L.name.toLowerCase()} level`; })()}</span></a>`;
  }).join("");
  return `
  <section class="hero">
    <canvas id="net" aria-hidden="true"></canvas>
    <div class="floor" aria-hidden="true"></div>
    <div class="legend-live">A neural network, firing. Each pulse is a signal passing from one layer of neurons to the next.</div>
    <div class="fade"></div>
    <div class="wrap">
      <p class="typer" aria-hidden="true"><span class="pr">&gt;</span> how AI <span id="typer"></span><i class="caret"></i></p>
      <h1>See inside the machine.</h1>
      <p class="lead">How artificial intelligence works, from the first idea to the power plants that run it. Explained at four depths, with live demos you can poke at.</p>
      <div class="cta"><button class="btn go" data-jump="levels">Choose your level</button><a class="btn" href="#lab">Open the lab</a></div>
    </div>
  </section>
  <div class="wrap"><div class="portals" id="levels">${portals}</div></div>
  <section class="band"><div class="wrap">
    <h2>Go deeper</h2>
    <p class="intro">Four guides for every level: where AI is used, what it costs, how the big assistants compare, and the arguments about it.</p>
    <div class="teasers four">${XR.map(k => { const P = window.EXPLORE[k]; return `<a href="#${k}" style="--c:${P.hue}"><h3>${esc(P.name)}</h3><p>${esc(P.sub)}</p></a>`; }).join("")}</div>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>Follow one question through the machine</h2>
    <p class="intro">When you ask an AI something, your words leave your device and travel to some of the most power-hungry buildings on Earth. Step through the trip.</p>
    <div data-w="journey"></div>
  </div></section>
  <section class="band mteaser"><div class="wrap">
    <span class="age">Our mission</span>
    <h2>AI education for the generation that will shape it.</h2>
    <p class="intro">Free, sourced, and honest about both the promise and the problems. Built so every young person can understand, use, question and build AI.</p>
    <a class="btn go" href="#mission">Read our mission</a>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>Try it live</h2>
    <p class="intro">Every level page has demos built in. The lab collects them all in one place.</p>
    <div class="teasers">
      <a href="#lab"><h3>LLM vs. specialist</h3><p>Ask a real large language model and a tiny one-job model the same thing. See who wins, and when.</p></a>
      <a href="#lab"><h3>Watch an agent work</h3><p>See an AI decide to use a calculator, a tokenizer and a fact lookup, one step at a time.</p></a>
      <a href="#lab"><h3>Train a perceptron</h3><p>Drop points, press learn, and watch the first kind of neural network find a boundary.</p></a>
    </div>
  </div></section>
  <section class="band"><div class="wrap">
    <h2>75 years of AI</h2>
    <p class="intro">Ideas, winters and breakthroughs. Each card links to the original paper.</p>
    <div data-w="timeline"></div>
  </div></section>`;
}

function rings(i) {
  return `<svg class="rings" viewBox="0 0 400 400" aria-hidden="true">${[0,1,2,3].map(j => {
    const r = 60 + j * 42, on = j <= i;
    return `<circle cx="200" cy="200" r="${r}" fill="none" stroke="${on ? "var(--lv)" : "rgba(255,255,255,.12)"}" stroke-width="${on ? 2 : 1}" stroke-dasharray="${on ? "" : "4 6"}" opacity="${on ? 1 - j * .15 : 1}"/>`;
  }).join("")}<circle cx="200" cy="200" r="22" fill="var(--lv)" opacity=".9"/></svg>`;
}

/* The index at the top of each page: every heading, numbered, grouped by part. */
function indexBox(groups, meta) {
  const small = matchMedia("(max-width:700px)").matches; let n = 0;
  return `<nav class="idx" aria-label="On this page"><div class="idxhead"><h2>On this page</h2><span>${meta}</span></div><div class="idxgrid${groups.length === 1 ? " one" : ""}">${groups.map(([t, items], i) => {
    const list = `<ol start="${n + 1}">${items.map(([id, h, k]) => { n++; return `<li${k ? ` data-k="${k}"` : ""}><a href="#${current()}" data-jump="${id}"><span class="no">${n}</span><span>${esc(h)}</span></a></li>`; }).join("")}</ol>`;
    return t ? `<details class="idxpart"${!small || !i ? " open" : ""}><summary><b>${esc(t)}</b><small>${items.length} ${items.length === 1 ? "topic" : "topics"}</small></summary>${list}</details>` : `<div class="idxpart">${list}</div>`;
  }).join("")}</div></nav>`;
}
function toc(L, key) {
  const G = []; L.sections.forEach(s => { if (s.part || !G.length) G.push([s.part || "", []]); G[G.length - 1][1].push([`s-${s.id}`, s.h, key + ":" + s.id]); });
  G[G.length - 1][1].push(["quiz", `Quiz: ${L.quiz.length} questions`]);
  return indexBox(G, `${L.sections.length} topics in ${G.length} parts. Pick any one, in any order.`);
}
/* Other long pages get the same index, built from their headings. */
function autoIndex() {
  const hero = $(".lvhero .wrap", $("#app")); if (!hero || $(".idx", hero)) return;
  const it = $$(".sec[id^=s-], .debate[id]", $("#app")).map(e => { const h = $("h2, h3", e); return h && h.textContent.trim() ? [e.id, h.textContent.trim()] : null; }).filter(Boolean);
  if (it.length > 2) hero.insertAdjacentHTML("beforeend", indexBox([["", it]], `${it.length} topics`));
}
/* Section navigator: shows where you are, and opens the full list from anywhere on the page. */
function sectionNav() {
  const old = $("#secnav"); if (old) old.remove();
  const idx = $(".idx", $("#app")); if (!idx) return;
  const items = $$("a[data-jump]", idx).map(a => ({ el: document.getElementById(a.dataset.jump), t: a.lastElementChild.textContent, a })).filter(x => x.el); if (items.length < 4) return;
  const nav = document.createElement("div"); nav.id = "secnav"; nav.hidden = true;
  nav.innerHTML = `<div class="snlist glass" id="snlist" hidden></div><button type="button" class="snb" data-d="-1" aria-label="Previous topic">‹</button><button type="button" class="snb cur" aria-expanded="false" aria-controls="snlist"></button><button type="button" class="snb" data-d="1" aria-label="Next topic">›</button>`;
  document.body.appendChild(nav);
  const list = $("#snlist"), cur = $(".cur", nav); let k = -1, tick = 0;
  list.innerHTML = idx.querySelector(".idxgrid").innerHTML; $$("details", list).forEach(d => d.open = true);
  const links = $$("a[data-jump]", list), show = o => { list.hidden = !o; cur.setAttribute("aria-expanded", o); if (o && links[k]) links[k].scrollIntoView({ block: "center" }); };
  const upd = () => { tick = 0; let n = -1; items.forEach((x, i) => { if (x.el.getBoundingClientRect().top < innerHeight * .4) n = i; }); nav.hidden = n < 0; if (n < 0) show(false); if (n !== k && n >= 0) { k = n; cur.innerHTML = `<b>${k + 1} of ${items.length}</b><span>${esc(items[k].t)}</span>`; links.forEach((a, i) => { if (i === k) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); } };
  const on = () => { if (!tick) tick = requestAnimationFrame(upd); };
  cur.onclick = () => show(list.hidden); $$("[data-d]", nav).forEach(b => b.onclick = () => { const x = items[Math.max(0, Math.min(items.length - 1, k + +b.dataset.d))]; x.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });
  list.addEventListener("click", e => { if (e.target.closest("a")) show(false); });
  const esc1 = e => { if (e.key === "Escape" && !list.hidden) { show(false); cur.focus(); } }, out = e => { if (!nav.contains(e.target)) show(false); };
  addEventListener("scroll", on, { passive: true }); document.addEventListener("keydown", esc1); document.addEventListener("click", out);
  onClean(() => { removeEventListener("scroll", on); document.removeEventListener("keydown", esc1); document.removeEventListener("click", out); nav.remove(); }); upd();
}
const markIndex = () => { const d = doneMap(); $$(".idx li[data-k], #snlist li[data-k]").forEach(li => li.classList.toggle("learned", !!d[li.dataset.k])); };

function level(key) {
  const L = LV[key], i = ORDER.indexOf(key), used = []; let pn = 0;
  const secs = L.sections.map(s => {
    const txt = `<div class="txt"><h2>${esc(s.h)}</h2>${cite(s.body, used)}</div>`;
    const ph = s.part ? `<div class="part" id="p-${s.id}"><span>Part ${++pn}</span><h2>${esc(s.part)}</h2></div>` : "";
    return ph + (s.w ? `<section class="sec${s.wide ? " solo wide" : ""}" id="s-${s.id}">${txt}<div class="wid" data-w="${s.w}" data-opt='${JSON.stringify(s.wopt || {})}'></div></section>`
               : `<section class="sec solo" id="s-${s.id}">${txt}</section>`);
  }).join("");
  const others = ORDER.filter(k => k !== key).map(k => `<a href="#${k}">Switch to ${LV[k].name}</a>`).join("");
  return `
  <section class="lvhero">${rings(i)}<div class="wrap">
    <span class="age">${L.name} level · ${L.ages}</span>
    <h1>${esc(L.hero)}</h1><p>${esc(L.sub)}</p>
    ${toc(L, key)}
    <div class="levelswitch">${others}</div>
    <div id="lvmeter" class="lvmeter" aria-live="polite"></div>
  </div></section>
  <div class="wrap">${secs}</div>
  <section class="band"><div class="wrap"><h2>Go deeper</h2><div class="teasers four">${XR.map(k => { const P = window.EXPLORE[k]; return `<a href="#${k}" style="--c:${P.hue}"><h3>${esc(P.name)}</h3><p>${esc(P.sub)}</p></a>`; }).join("")}</div></div></section>
  <section class="band" id="quiz"><div class="wrap"><h2>Check what you learned</h2><p class="intro">${L.quiz.length} questions. Pick an answer to see why it's right or wrong.</p><div data-w="quiz" data-opt='{"level":"${key}"}'></div></div></section>
  ${sourcesBand(used)}`;
}

const LABS = [
  ["Games", "animal"], ["Games", "rps"], ["Games", "match", { set: "wrong" }], ["Games", "isai"], ["Games", "match", { set: "ship" }], ["Games", "match", { set: "hardware" }],
  ["Train a model", "trainer", { uni: true }], ["Train a model", "digit", { inside: true }], ["Train a model", "teach"], ["Train a model", "rl", { uni: true }], ["Train a model", "kmeans"], ["Train a model", "sorter"], ["Train a model", "neuron"],
  ["Language", "ngram"], ["Language", "compare", null, 1], ["Language", "agent", null, 1], ["Language", "tokens"], ["Language", "nextword"], ["Language", "attention"], ["Language", "pref"],
  ["Images and data", "conv"], ["Images and data", "diffuse"], ["Images and data", "feed"], ["Images and data", "filter"],
  ["Under the hood", "graph"], ["Under the hood", "gradient"], ["Under the hood", "optims"], ["Under the hood", "overfit", { uni: true }], ["Under the hood", "threshold", { uni: true }], ["Under the hood", "rank"], ["Under the hood", "shapes"], ["Under the hood", "stackw"],
  ["Build and run", "project"], ["Build and run", "codelab", { set: ["spam", "scratch", "digits", "loop", "autograd", "gpt", "lora"] }], ["Build and run", "filesize"], ["Build and run", "vram"], ["Build and run", "ckpt"], ["Build and run", "drift"], ["Build and run", "picker"],
  ["Cost and planet", "cost"], ["Cost and planet", "traincost"], ["Cost and planet", "flops"], ["Cost and planet", "energy"], ["Cost and planet", "minerals", null, 1], ["Cost and planet", "journey", null, 1]
];
function lab() {
  const used = ["iea25", "iea26", "ieaDemand", "lbnlNews", "spectrum", "aiindex", "aiindexRD", "aiindex24", "usgsDC", "usgsList", "kaplan", "chinchilla", "vaswani", "rosenblatt", "react", "bpe", "claudePricing", "openaiPricing", "geminiPricing"];
  return `
  <section class="lvhero" style="--lv:#5B8CFF">${rings(3)}<div class="wrap">
    <span class="age">All levels</span><h1>The lab</h1>
    <p>Every interactive demo on the site, in one place. They all run on your own device, for free. If live AI is connected, a few can use a full language model too.</p>
  </div></section>
  <div class="wrap" style="padding-block:48px">
    <div class="labtabs" role="group" aria-label="Show demos about">${["All", ...new Set(LABS.map(l => l[0]))].map((c, i) => `<button type="button" class="chip" data-lab="${c}" aria-pressed="${!i}">${c} <small>${i ? LABS.filter(l => l[0] === c).length : LABS.length}</small></button>`).join("")}</div>
    <div class="labgrid">${LABS.map(([c, w, o, span]) => `<div${span ? ' class="span"' : ""} data-cat="${c}" data-w="${w}" data-opt='${JSON.stringify(o || {})}'></div>`).join("")}</div>
  </div>
  ${sourcesBand(used)}`;
}

function glossary() {
  return `
  <section class="lvhero" style="--lv:#36E2D4"><div class="wrap">
    <span class="age">Reference</span><h1>Glossary</h1>
    <p>${window.GLOSSARY.length} terms, in plain language.</p>
    <div style="max-width:460px;margin-top:22px"><label for="gl-q">Search terms</label><input type="search" id="gl-q" placeholder="Try 'token' or 'GPU'"></div>
  </div></section>
  <div class="wrap" style="padding-block:20px 64px"><div class="cardbox" data-w="cards"></div><div class="gl" id="gl-list"></div></div>`;
}

/* ---------- router ---------- */
function current() {
  const h = location.hash.slice(1);
  if (ROUTES.includes(h)) return h;
  const p = location.pathname.replace(/^\/+|\/+$/g, "").split("/").pop();
  if (ROUTES.includes(p)) return p;
  return "home";
}
function render() {
  cleanups.forEach(f => { try { f(); } catch (e) {} }); cleanups = [];
  const r = current(), app = $("#app");
  const hue = r === "mission" ? "#C38BFF" : LV[r] ? LV[r].hue : window.EXPLORE[r] ? window.EXPLORE[r].hue : r === "lab" ? "#5B8CFF" : "#36E2D4";
  document.documentElement.style.setProperty("--lv", hue);
  const V = { home, lab, glossary, mission: missionView, uses: usesView, costs: costsView, choose: chooseView, debates: debatesView, sources: sourcesView };
  app.innerHTML = LV[r] ? level(r) : V[r]();
  document.title = r === "home" ? "Latent: learn how AI works" : (LV[r] ? LV[r].name + " level" : window.EXPLORE[r] ? window.EXPLORE[r].name : r[0].toUpperCase() + r.slice(1)) + " | Latent";
  $$(".nav a").forEach(a => { if (a.dataset.route === r) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  $$(".dd").forEach(d => d.classList.toggle("cur", (d.dataset.g === "levels" && !!LV[r]) || (d.dataset.g === "explore" && XR.includes(r)) || (d.dataset.g === "more" && ["lab", "glossary", "mission"].includes(r))));
  closeMenus();
  $$("[data-w]", app).forEach(el => {
    const f = W[el.dataset.w]; let opt = {};
    try { opt = JSON.parse(el.dataset.opt || "{}"); } catch (e) {}
    if (f) { try { f(el, opt); } catch (e) { el.innerHTML = `<div class="w glass"><p class="tiny">This demo couldn't load.</p></div>`; console.error(e); } }
  });
  $$(".tradeoffs", app).forEach(tradeoffs);
  $$("table.stack", app).forEach(t => { const hs = [...t.querySelectorAll("thead th")].map(h => h.textContent); t.querySelectorAll("tbody tr").forEach(tr => [...tr.children].forEach((td, i) => td.dataset.l = hs[i] || "")); });
  if (r === "home") heroNet();
  if (r === "glossary") gloss();
  if (r === "lab") $$("[data-lab]", app).forEach(b => b.onclick = () => { $$("[data-lab]", app).forEach(x => x.setAttribute("aria-pressed", x === b)); $$("[data-cat]", app).forEach(d => { d.hidden = b.dataset.lab !== "All" && d.dataset.cat !== b.dataset.lab; if (!d.hidden) d.classList.add("in"); }); });
  bindExplore(r);
  formulaCards(app);
  addSectionTools(r);
  document.dispatchEvent(new CustomEvent("routed", { detail: r }));
  autoIndex(); sectionNav(); markIndex();
  if (LV[r]) { updateMeter(r); const tl = $("#tutor-lv"); if (tl) tl.value = r; }
  window.scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("hashchange", () => { if (ROUTES.includes(location.hash.slice(1)) || !location.hash) render(); });
document.addEventListener("click", e => {
  const j = e.target.closest("[data-jump]");
  if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; }
  const c = e.target.closest("[data-src]");
  if (c) { const li = document.getElementById("src-" + c.dataset.src); if (li) { li.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); li.classList.add("flash"); setTimeout(() => li.classList.remove("flash"), 1600); } }
});

/* ---------- learner features: progress, read aloud, text size, tutor ---------- */
const store = { get(k, d) { try { const v = localStorage.getItem("latent:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("latent:" + k, JSON.stringify(v)); } catch (e) {} } };
const doneMap = () => store.get("done", {});
const levelProgress = k => { const L = LV[k], d = doneMap(); const n = L.sections.filter(s => d[k + ":" + s.id]).length; return [n, L.sections.length]; };
function addSectionTools(key) {
  $$(".sec[id^=s-]").forEach(secEl => {
    const sid = secEl.id.slice(2), h2 = $("h2", secEl); if (!h2) return;
    const bar = document.createElement("div"); bar.className = "stools";
    const k = key + ":" + sid, on = !!doneMap()[k];
    bar.innerHTML = `<button class="chip sm listen" type="button" aria-pressed="false"><span class="ico" aria-hidden="true"></span><span class="lbl">Listen</span></button>${LV[key] ? `<label class="learned"><input type="checkbox" id="done-${key}-${sid}" ${on ? "checked" : ""}> I learned this</label>` : ""}`;
    h2.after(bar);
    const lb = $(".listen", bar);
    lb.onclick = () => { if (lb.getAttribute("aria-pressed") === "true") stopReading(); else readSection(secEl, lb, key); };
    const cb = $("input", bar); if (cb) cb.onchange = () => { const d = doneMap(); if (cb.checked) d[k] = 1; else delete d[k]; store.set("done", d); updateMeter(key); markIndex(); };
  });
  onClean(stopReading);
}

/* ---------- read aloud: Claude voice when available, best browser voice otherwise ---------- */
let TTS = null, reading = null, ttsState = "pending";
(async () => {
  try { if (window.claude && typeof window.claude.use === "function") TTS = await window.claude.use("tts"); } catch (e) { TTS = null; }
  if (TTS) {
    try { TTS.onLine(({ id }) => { if (reading && id) mark(reading.lines[+String(id).slice(1)]); }); } catch (e) {}
    try { TTS.onState(({ state }) => { if (state === "idle" && reading) endReading(); if (reading) setPlayer(state === "paused" ? "paused" : "playing"); }); } catch (e) {}
  }
  ttsState = TTS ? "ready" : "off";
  document.dispatchEvent(new Event("tts-state"));
})();
const vpref = () => store.get("voice", { v: "", r: 1 });
const SAYMAP = [[/≈/g, " approximately "], [/×/g, " times "], [/→/g, ", "], [/−/g, " minus "], [/%/g, " percent"], [/\$(\d)/g, "$1"], [/e\.g\./g, "for example"], [/i\.e\./g, "that is"], [/\s+/g, " "]];
const sayable = t => { SAYMAP.forEach(([a, b]) => { t = t.replace(a, b); }); return t.trim(); };
function cleanText(el) { const c = el.cloneNode(true); $$("sup.cite, .stools, .wid, .fxcard", c).forEach(x => x.remove()); return c.textContent; }
function speechLines(secEl) {
  const L = [], add = (el, t) => { t = sayable(t); if (t) L.push({ el, text: t.slice(0, 1900) }); };
  const h2 = $("h2", secEl); if (h2) add(h2, h2.textContent + ".");
  const txt = $(".txt", secEl);
  [...txt.children].forEach(ch => {
    if (ch === h2 || ch.matches(".stools, .fxcard")) return;
    if (ch.matches(".formula")) { const f = (window.FORMULAS || {})[ch.dataset.fx]; if (f) { add(ch, "Here's the formula. " + f.say); const card = ch.nextElementSibling; add(card && card.matches(".fxcard") ? card : ch, "In plain words: " + f.plain); } return; }
    if (ch.matches("ul, ol")) { $$(":scope > li", ch).forEach(li => add(li, cleanText(li))); return; }
    if (ch.matches(".grid3, .grid4, .vs")) { [...ch.children].forEach(c => { const h = $("h4", c), pp = $("p", c); add(c, (h ? h.textContent + ". " : "") + (pp ? cleanText(pp) : "")); }); return; }
    if (ch.matches(".tradeoffs, .scroll, table")) return;
    add(ch, cleanText(ch));
  });
  return L;
}
function mark(line) { $$(".reading").forEach(x => x.classList.remove("reading")); if (line && line.el) { line.el.classList.add("reading"); const r = line.el.getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 90) line.el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } }
function setPlayer(state, title) {
  const pl = $("#player"); if (!pl) return;
  if (state === "off") { pl.hidden = true; return; }
  pl.hidden = false; if (title) $("#pl-t").textContent = title;
  $("#pl-p").textContent = state === "paused" ? "Resume" : "Pause"; pl.dataset.state = state;
}
function endReading() { if (!reading) return; const b = reading.btn; reading = null; mark(null); if (b) { b.setAttribute("aria-pressed", "false"); $(".lbl", b).textContent = "Listen"; } setPlayer("off"); }
function stopReading() { try { TTS && TTS.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} endReading(); }
function bestBrowserVoice() {
  const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [], en = vs.filter(v => /^en/i.test(v.lang));
  const pick = [/natural/i, /neural/i, /online/i, /premium|enhanced/i, /google us english/i, /samantha|aria|jenny|ava|zoe|serena/i];
  for (const rx of pick) { const v = en.find(x => rx.test(x.name)); if (v) return v; }
  return en.find(v => v.localService === false) || en[0] || null;
}
async function readSection(secEl, btn, key) {
  stopReading();
  const lines = speechLines(secEl); if (!lines.length) return;
  reading = { btn, lines }; btn.setAttribute("aria-pressed", "true"); $(".lbl", btn).textContent = "Stop";
  const title = ($("h2", secEl) || {}).textContent || "This section", pv = vpref(), rate = pv.r * (key === "primary" ? .94 : 1);
  setPlayer("playing", title); mark(lines[0]);
  if (TTS) {
    try { await TTS.speak(lines.map((l, i) => Object.assign({ text: l.text, id: "L" + i, language: "en", rate }, pv.v ? { voice: pv.v } : {}))); }
    catch (e) { if (e && e.code === "not_granted") { TTS = null; document.dispatchEvent(new Event("tts-state")); return readSection(secEl, btn, key); } }
    if (reading && reading.btn === btn) endReading(); return;
  }
  if (!("speechSynthesis" in window)) { $(".lbl", btn).textContent = "Not supported"; reading = null; setPlayer("off"); return; }
  const v = bestBrowserVoice();
  lines.forEach((l, i) => { const u = new SpeechSynthesisUtterance(l.text); if (v) u.voice = v; u.rate = rate * .97; u.pitch = 1.03;
    u.onstart = () => reading && mark(l); if (i === lines.length - 1) u.onend = () => { if (reading && reading.btn === btn) endReading(); }; speechSynthesis.speak(u); });
}
{
  const pl = $("#player");
  if (pl) {
    $("#pl-p").onclick = () => { const paused = pl.dataset.state === "paused";
      try { if (TTS) paused ? TTS.resume() : TTS.pause(); else paused ? speechSynthesis.resume() : speechSynthesis.pause(); } catch (e) {}
      setPlayer(paused ? "playing" : "paused"); };
    $("#pl-s").onclick = stopReading;
  }
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {};
}

/* ---------- formula explainers ---------- */
function formulaCards(root) {
  $$(".formula[data-fx]", root).forEach(f => {
    const F = (window.FORMULAS || {})[f.dataset.fx]; if (!F || (f.nextElementSibling && f.nextElementSibling.matches(".fxcard"))) return;
    const d = document.createElement("div"); d.className = "fxcard";
    d.innerHTML = `<p class="fxplain"><b>In plain words:</b> ${esc(F.plain)}</p>
      <h5>What each symbol means</h5><dl class="fxsyms">${F.sym.map(s => `<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join("")}</dl>
      <details class="fxex"><summary>Worked example with real numbers</summary><p>${esc(F.ex)}</p></details>`;
    f.after(d);
  });
}
function updateMeter(key) {
  const m = $("#lvmeter"); if (!m || !LV[key]) return;
  const [n, t] = levelProgress(key), q = store.get("quiz", {})[key];
  m.innerHTML = `<div class="meter"><i style="width:${n / t * 100}%"></i></div><span><b>${n} of ${t}</b> sections learned${q != null ? ` · best quiz score ${q} of ${LV[key].quiz.length}` : ""}${n === t && q === LV[key].quiz.length ? ` · <b class="badge">${LV[key].name} badge earned</b>` : ""}</span>`;
}
{
  const sizes = [1, 1.12, 1.25]; let si = store.get("size", 0);
  const apply = () => { document.documentElement.style.fontSize = (16 * sizes[si]) + "px"; document.body.style.fontSize = (17 * sizes[si]) + "px"; $$("[data-sz]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.sz === si)); };
  $$("[data-sz]").forEach(b => b.onclick = () => { si = +b.dataset.sz; store.set("size", si); apply(); });
  const vs = $("#set-voice"), vr = $("#set-rate"), vt = $("#set-try"), pv = vpref();
  if (vs) { vs.value = pv.v; vs.onchange = () => store.set("voice", Object.assign(vpref(), { v: vs.value })); }
  if (vr) { vr.value = pv.r; const lab = () => $("#set-rv").textContent = (+vr.value).toFixed(2) + "×"; lab(); vr.oninput = () => { store.set("voice", Object.assign(vpref(), { r: +vr.value })); lab(); }; }
  if (vt) vt.onclick = async () => { const p = vpref(), t = "Hi! I'm the Latent reading voice. I'll read each section out loud, and highlight the words as I go.";
    try { if (TTS) await TTS.speak(t, Object.assign({ rate: p.r, language: "en" }, p.v ? { voice: p.v } : {})); else { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); const bv = bestBrowserVoice(); if (bv) u.voice = bv; u.rate = p.r; speechSynthesis.speak(u); } } catch (e) {} };
  const note = () => { const n = $("#set-vnote"); if (n) n.textContent = TTS ? "Using Claude's natural voices." : ttsState === "pending" ? "Checking for Claude's voices…" : "Claude's voices work when this site is open inside Claude. Elsewhere, your device's best voice is used."; };
  document.addEventListener("tts-state", note); note();
  const sb = $("#settings-b"), sp = $("#settings");
  if (sb && sp) { sb.onclick = e => { e.stopPropagation(); const o = sp.hidden; sp.hidden = !o; sb.setAttribute("aria-expanded", o); };
    document.addEventListener("click", e => { if (!sp.hidden && !e.target.closest("#settings, #settings-b")) { sp.hidden = true; sb.setAttribute("aria-expanded", "false"); } }); }
  apply();
}
function tutor() {
  const fab = $("#tutor-fab"), panel = $("#tutor"); if (!fab || !panel) return;
  const log = $("#tutor-log"), inp = $("#tutor-in"), lvSel = $("#tutor-lv"); let ctrl = null, hist = [];
  const open = o => { panel.hidden = !o; fab.setAttribute("aria-expanded", o); if (o) inp.focus(); };
  fab.onclick = () => open(panel.hidden); $("#tutor-x").onclick = () => { open(false); fab.focus(); };
  const say = (html) => { const d = document.createElement("div"); d.className = "tmsg ai"; d.innerHTML = html; log.appendChild(d); log.scrollTop = d.offsetTop - log.offsetTop - 8; return d; };
  /* Built-in helper: searches this site's own text and shows the best passages. No API. */
  const stem = w => w.toLowerCase().replace(/(?:ing|ers|er|ed|es|s)$/, "") || w, STOP = new Set("the a an of in on to and or for is are was be how what which who when why does do did can could should it its this that with about tell me explain give i you we my your there have has page please simply more mean means really work works like just so if not".split(" ")), terms = t => (t.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !STOP.has(w)).map(stem);
  const ALSO = { environment: "energy electricity water", climate: "energy electricity water", planet: "energy electricity water", pollution: "energy electricity", cheat: "homework schoolwork essay", school: "schoolwork homework", homework: "schoolwork", job: "jobs work", career: "jobs", danger: "risk harm safety", dangerous: "risk harm safety", safe: "safety risk", scary: "risk safety", price: "cost", expensive: "cost price", money: "cost price", wrong: "mistakes invent", lie: "mistakes invent", lying: "mistakes invent", hallucinate: "mistakes invent", chip: "GPU", chips: "GPU", brain: "neuron network", chatgpt: "chatbot LLM", claude: "chatbot LLM", gemini: "chatbot LLM", unfair: "bias", racist: "bias", language: "Python code", fake: "deepfakes", art: "artists copyright" };
  let DOCS = null;
  function docs() {
    if (DOCS) return DOCS; DOCS = []; const box = document.createElement("div"), put = (o) => { o.w = terms(o.head + " " + o.head + " " + o.text); o.n = o.w.length; DOCS.push(o); };
    window.GLOSSARY.forEach(g => put({ kind: "word", head: g[0], text: g[1], go: "glossary" }));
    ORDER.forEach(k => LV[k].sections.forEach(s => { box.innerHTML = s.body.replace(/\[@\w+\]/g, ""); $$("table, .formula, h3, h4", box).forEach(x => x.remove()); $$("p, li", box).forEach(p => { const t = p.textContent.replace(/\s+/g, " ").trim(); if (t.length > 45) put({ kind: "text", head: s.h, text: t, go: k, id: "s-" + s.id, lv: k }); }); }));
    window.DEBATES.forEach(d => put({ kind: "text", head: d.h, text: d.now.replace(/\[@\w+\]/g, ""), go: "debates", id: "d-" + d.id }));
    window.FACTS.forEach(f => put({ kind: "fact", head: f.k, text: f.v, src: S[f.s] }));
    const df = {}; DOCS.forEach(d => new Set(d.w).forEach(w => df[w] = (df[w] || 0) + 1)); DOCS.idf = w => df[w] ? Math.log(1 + DOCS.length / df[w]) : 0; return DOCS;
  }
  const near = () => { let b = null; $$(".sec[id^=s-]", $("#app")).forEach(e => { if (e.getBoundingClientRect().top < innerHeight * .6) b = e; }); return b && $("h2", b) ? $("h2", b).textContent : ""; };
  function helper(q) {
    if (/\b(kill myself|suicid|self.?harm|hurt myself|want to die|end my life|abus(ed|ing) me|hits me)\b/i.test(q)) { say("<p>I'm really glad you said something. I'm only a search helper, so please talk to a trusted adult right now: a parent, teacher, school counselor or doctor.</p><p>In the U.S., you can call or text <b>988</b> at any time. If you're in danger, call your local emergency number.</p>"); return; }
    const lv = lvSel.value;
    if (/^quiz me/i.test(q)) { const Q = LV[lv].quiz, x = Q[Math.random() * Q.length | 0], d = say(`<p><b>${esc(x.q)}</b></p><div class="row">${x.a.map((a, i) => `<button type="button" class="chip sm" data-a="${i}">${esc(a)}</button>`).join("")}</div>`); $$("[data-a]", d).forEach(b => b.onclick = () => { const i = +b.dataset.a; $$("[data-a]", d).forEach((y, j) => { y.disabled = true; if (j === x.c) y.classList.add("yes"); else if (j === i) y.classList.add("nope"); }); d.insertAdjacentHTML("beforeend", `<p>${i === x.c ? "Right! " : "Not quite. "}${esc(x.why)}</p>`); log.scrollTop = log.scrollHeight; }); return; }
    const simple = /^explain this page more simply/i.test(q), eg = /^give me a real-life example/i.test(q), topic = simple || eg ? near() : q, want = simple ? (lv === "university" ? "high" : lv === "high" ? "middle" : "primary") : lv, D = docs(), T = [...new Set(terms((topic || "artificial intelligence") + " " + (simple || eg ? "" : (topic.toLowerCase().match(/[a-z]+/g) || []).map(w => ALSO[w] || "").join(" "))).filter((w, i, a) => w !== "ai" || a.length === 1))];
    const R = D.map(d => { let s = 0; T.forEach(w => { const f = d.w.filter(x => x === w).length; if (f) s += D.idf(w) * f * 2.2 / (f + 1.2 * (.4 + .6 * d.n / 40)); }); if (d.kind === "word") { const h = terms(d.head); if (h.length && h.every(w => T.includes(w))) s *= 2.2; } if (d.lv) s *= d.lv === want ? 1.5 : simple ? .5 : 1; if (eg && /example|imagine|such as|like a|spam|photo|phone/i.test(d.text)) s *= 1.6; return [s, d]; }).filter(x => x[0] > 1.2 && (!simple || x[1].kind === "word" || x[1].lv === want)).sort((a, b) => b[0] - a[0]);
    if (!R.length) { say(`<p>I couldn't find that on this site. I only search these pages, so try a word like "token", "training", "GPU" or "bias".</p>`); return; }
    const out = [], seen = new Set(), w = R.find(x => x[1].kind === "word"); if (w && w[0] >= R[0][0] * .6) out.push(w[1]); for (const [s, d] of R) { if (out.length >= (simple ? 2 : 3) || s < R[0][0] * .55) break; if (out.includes(d) || seen.has(d.id) || (d.kind === "word" && out.length)) continue; if (d.id) seen.add(d.id); out.push(d); }
    const e = say((simple || eg) && topic ? `<p class="tiny">About "${esc(topic)}"</p>` : ""); out.forEach(d => { e.insertAdjacentHTML("beforeend", `<div class="hit"><p>${d.kind === "word" ? `<b>${esc(d.head)}:</b> ` : ""}${esc(d.text)}</p>${d.src ? `<a href="${d.src.url}" target="_blank" rel="noopener">${esc(d.src.org)}</a>` : `<a href="#${d.go}" data-goto="${d.id || ""}">${d.kind === "word" ? "Open the glossary" : `Read "${esc(d.head)}"${d.lv ? ` in ${LV[d.lv].name}` : ""}`}</a>`}</div>`); });
    $$("[data-goto]", e).forEach(a => a.onclick = ev => { ev.preventDefault(); const id = a.dataset.goto, h = a.getAttribute("href"); if (location.hash !== h) location.hash = h; if (innerWidth < 700) open(false); setTimeout(() => { const t = id && document.getElementById(id); if (!t) return; const b = $(".dhead", t); if (b && b.getAttribute("aria-expanded") === "false") b.click(); t.scrollIntoView({ behavior: "instant" }); }, 350); }); log.scrollTop = e.offsetTop - log.offsetTop - 8;
  }
  const add = (who, text) => { const d = document.createElement("div"); d.className = "tmsg " + who; d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
  $$("[data-tq]", panel).forEach(b => b.onclick = () => { inp.value = b.dataset.tq; send(); });
  async function send() {
    const q = inp.value.trim(); if (!q) return; inp.value = "";
    add("me", q);
    if (!LLM) { helper(q); return; }
    const lvl = lvSel.value, page = current(), title = document.title.replace(" | Latent", "");
    const style = { primary: "a curious 8-year-old: very short sentences, everyday comparisons, no jargon", middle: "a 12-year-old: clear and friendly, define any technical word", high: "a 16-year-old: precise, can use simple math and correct terms", university: "a university student: rigorous, technical, mention key papers by name when useful" }[lvl];
    const sys = `You are Latent's AI tutor on an educational website about how artificial intelligence works. The student is reading the page "${title}". Explain for ${style}. Keep answers under 120 words, plain text, no markdown. Be accurate; if you are not sure, say so and suggest how to check. Encourage the student to think: end with one short follow-up question when it helps learning. If a question is about homework, help them understand rather than just giving a finished answer to copy. Never ask for or encourage sharing personal information such as full name, address, school, or passwords. If the student seems upset, unsafe, or mentions self-harm or abuse, respond kindly and tell them to talk to a trusted adult right away, and in the U.S. they can call or text 988. Stay on topics suitable for students.`;
    hist.push({ role: "user", content: q }); hist = hist.slice(-8);
    const msgs = [{ role: "user", content: sys + "\n\nStudent's first message follows." }, { role: "assistant", content: "Understood. I'm ready to help." }, ...hist];
    const out = add("ai", "Thinking…");
    if (ctrl) ctrl.abort(); ctrl = new AbortController();
    try { const r = await LLM(msgs, { modelTier: "default", cache: false, signal: ctrl.signal, onText: ({ text }) => { out.textContent = text; log.scrollTop = log.scrollHeight; } }); out.textContent = r.text; hist.push({ role: "assistant", content: r.text }); }
    catch (e) { if (e && e.name === "AbortError") return; out.textContent = "Live AI isn't answering right now, so I searched this site instead."; hist.pop(); helper(q); }
  }
  $("#tutor-f").onsubmit = e => { e.preventDefault(); send(); };
  document.addEventListener("llm-state", () => { $("#tutor-st").innerHTML = LLM ? llmBadge() : `<span class="off">Searches this site. No internet AI needed</span>`; });
}

/* ---------- menus, progress, back to top ---------- */
function closeMenus(except) { $$(".dd").forEach(d => { if (d !== except) { d.classList.remove("open"); $("button", d).setAttribute("aria-expanded", "false"); } }); }
$$(".dd > button").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); const d = b.parentElement, o = !d.classList.contains("open"); closeMenus(d); d.classList.toggle("open", o); b.setAttribute("aria-expanded", o); if (o) { const f = $(".ddm a", d); f && f.focus(); } }));
document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeMenus(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { const o = $(".dd.open"); closeMenus(); o && $("button", o).focus(); } });
{
  const prog = $("#prog"), top = $("#totop");
  const sc = () => { const h = document.documentElement.scrollHeight - innerHeight; if (prog) prog.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%"; if (top) top.hidden = scrollY < 900; };
  addEventListener("scroll", sc, { passive: true }); addEventListener("resize", sc);
  if (top) top.onclick = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

/* ---------- hero network ---------- */
function heroNet() {
  const cv = $("#net"); if (!cv) return;
  const ctx = cv.getContext("2d"), layers = [5, 8, 9, 8, 6, 3];
  let W0 = 0, H0 = 0, nodes = [], edges = [], pulses = [], raf = 0, mx = 0, my = 0, glow = [];
  function build() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W0 = cv.clientWidth; H0 = cv.clientHeight; cv.width = W0 * dpr; cv.height = H0 * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = []; edges = [];
    const x0 = W0 * (W0 < 700 ? .08 : .34), x1 = W0 * .94;
    layers.forEach((n, li) => {
      const x = x0 + (x1 - x0) * li / (layers.length - 1), arr = [];
      for (let k = 0; k < n; k++) { const y = H0 * .14 + (H0 * .62) * (n === 1 ? .5 : k / (n - 1)) + (li % 2 ? 14 : 0); arr.push({ x, y, l: li }); }
      nodes.push(arr);
    });
    for (let li = 0; li < layers.length - 1; li++) nodes[li].forEach((a, i) => nodes[li + 1].forEach((b, j) => edges.push({ a, b, w: Math.sin(i * 7.3 + j * 3.1 + li) })));
    glow = nodes.map(a => a.map(() => 0));
  }
  function spawn(li, i) {
    if (li >= layers.length - 1) return;
    const a = nodes[li][i]; const targets = nodes[li + 1];
    const n = 1 + (Math.random() * 2 | 0);
    for (let k = 0; k < n; k++) { const j = Math.random() * targets.length | 0; pulses.push({ a, b: targets[j], li: li + 1, j, t: 0, v: .012 + Math.random() * .012 }); }
  }
  function draw() {
    ctx.clearRect(0, 0, W0, H0);
    const ox = (mx - .5) * 14, oy = (my - .5) * 10;
    ctx.lineWidth = 1;
    for (const e of edges) {
      const alpha = .05 + .07 * Math.abs(e.w);
      ctx.strokeStyle = e.w > 0 ? `rgba(54,226,212,${alpha})` : `rgba(91,140,255,${alpha})`;
      ctx.beginPath(); ctx.moveTo(e.a.x + ox * e.a.l / 5, e.a.y + oy * e.a.l / 5); ctx.lineTo(e.b.x + ox * e.b.l / 5, e.b.y + oy * e.b.l / 5); ctx.stroke();
    }
    for (const p of pulses) {
      const x = p.a.x + (p.b.x - p.a.x) * p.t + ox * (p.a.l + (p.b.l - p.a.l) * p.t) / 5, y = p.a.y + (p.b.y - p.a.y) * p.t + oy * (p.a.l + (p.b.l - p.a.l) * p.t) / 5;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 10); g.addColorStop(0, "rgba(234,240,250,.95)"); g.addColorStop(.3, "rgba(54,226,212,.6)"); g.addColorStop(1, "rgba(54,226,212,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill();
    }
    nodes.forEach((arr, li) => arr.forEach((n, i) => {
      const gl = glow[li][i], x = n.x + ox * li / 5, y = n.y + oy * li / 5, last = li === layers.length - 1;
      if (gl > .02) { const g = ctx.createRadialGradient(x, y, 0, x, y, 28); g.addColorStop(0, `rgba(${last ? "255,107,87" : "54,226,212"},${.5 * gl})`); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 28, 0, 7); ctx.fill(); }
      ctx.fillStyle = "#0B1224"; ctx.strokeStyle = last ? "rgba(255,107,87,.9)" : `rgba(${li === 0 ? "54,226,212" : "154,167,194"},${.55 + .45 * gl})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x, y, 5 + gl * 2.5, 0, 7); ctx.fill(); ctx.stroke();
    }));
  }
  function tick() {
    if (Math.random() < .08) spawn(0, Math.random() * layers[0] | 0);
    for (const p of pulses) { p.t += p.v; if (p.t >= 1) { p.done = true; glow[p.li][p.j] = 1; if (Math.random() < .8) spawn(p.li, p.j); } }
    pulses = pulses.filter(p => !p.done).slice(-160);
    glow = glow.map(a => a.map(g => g * .95));
    draw(); raf = requestAnimationFrame(tick);
  }
  const ro = new ResizeObserver(() => { build(); draw(); }); ro.observe(cv);
  const mv = e => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; };
  addEventListener("pointermove", mv);
  build();
  if (reduce) { for (let k = 0; k < 4; k++) spawn(0, k); pulses.forEach(p => p.t = .5); draw(); }
  else tick();
  onClean(() => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", mv); });
}

/* ---------- helpers ---------- */
function canvasFit(cv, h) {
  const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth || 300;
  cv.width = w * dpr; cv.height = h * dpr; cv.style.height = h + "px";
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); return { c, w, h };
}
function tradeoffs(el) {
  let rows = []; try { rows = JSON.parse(el.dataset.rows); } catch (e) {}
  el.classList.add("bars");
  el.innerHTML = rows.map(r => `<div class="b"><span>${esc(r[0])}</span><div class="pair">
    <div class="t s" title="${esc(r[1])}"><i style="width:${r[2]}%"></i></div>
    <div class="t l" title="${esc(r[3])}"><i style="width:${r[4]}%"></i></div></div></div>`).join("") +
    `<p class="tiny" style="margin-top:8px"><span style="color:var(--ion)">■</span> Specialist&nbsp;&nbsp; <span style="color:var(--signal)">■</span> LLM</p>`;
}

/* ---------- tokenizer (simplified, BPE-style illustration) ---------- */
const COMMON = new Set("the a an and or but of to in on at for with from by is are was were be been it its this that these those i you he she we they me my your our their not no yes do does did have has had will would can could should what when where why how who which all some any more most other such only also than then there here up down out over into about after before just like time people year way day thing world life hand part child eye woman man place work week case point number group problem fact computer data model learn learning machine network language large small big good new old first last long great little own same right high different next early young important few public bad able ai chip chips power water energy brain robot ball light strong cat dog apple word words text token tokens think".split(" "));
const PRE = ["inter", "over", "under", "super", "pre", "dis", "un", "re"];
const SUF = ["ization", "ational", "ically", "ably", "ibly", "ation", "ition", "tion", "sion", "ness", "ment", "able", "ible", "ing", "ous", "ful", "less", "ity", "ive", "est", "ed", "ly", "er", "al", "s"];
function splitWord(w) {
  const lead = w.match(/^\s*/)[0], core = w.slice(lead.length), low = core.toLowerCase();
  if (core.length <= 5 || COMMON.has(low)) return [w];
  const out = []; let rest = core, first = lead;
  for (const p of PRE) if (low.startsWith(p) && core.length - p.length >= 4) { out.push(first + core.slice(0, p.length)); rest = core.slice(p.length); first = ""; break; }
  let tail = "";
  for (const s of SUF) if (rest.toLowerCase().endsWith(s) && rest.length - s.length >= 3) { tail = rest.slice(-s.length); rest = rest.slice(0, -s.length); break; }
  if (!COMMON.has(rest.toLowerCase()) && rest.length > 6) { const mid = Math.ceil(rest.length / 2); out.push(first + rest.slice(0, mid)); out.push(rest.slice(mid)); }
  else out.push(first + rest);
  if (tail) out.push(tail);
  return out;
}
function tokenize(text) {
  const raw = text.match(/\s*[A-Za-z]+|\s*\d{1,3}|\s*[^\sA-Za-z\d]|\s+/g) || [];
  return raw.flatMap(p => /[A-Za-z]/.test(p) ? splitWord(p) : [p]);
}
const tokId = t => { let h = 2166136261; for (const ch of t) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0) % 100000; };

/* ---------- specialist sentiment model ---------- */
const LEX = { love: 2.2, loved: 2.2, great: 1.8, amazing: 2.2, awesome: 2, good: 1.3, best: 1.8, fun: 1.4, happy: 1.6, wonderful: 2, excellent: 2.2, fantastic: 2.1, beautiful: 1.7, enjoyed: 1.8, like: .8, liked: 1, brilliant: 2, perfect: 2, nice: 1.1, cool: 1, favorite: 1.5, incredible: 2, delicious: 1.8, friendly: 1.3, helpful: 1.4, fast: .8,
  bad: -1.8, worst: -2.4, boring: -1.8, hate: -2.3, hated: -2.3, awful: -2.2, terrible: -2.3, sad: -1.4, poor: -1.4, horrible: -2.3, ugly: -1.6, broken: -1.6, slow: -1, annoying: -1.6, waste: -1.8, disappointing: -2, worse: -1.6, angry: -1.6, dull: -1.3, rude: -1.7, cold: -.6, needed: .4 };
function specialist(text) {
  const t0 = performance.now(), words = text.toLowerCase().match(/[a-z']+/g) || [];
  let s = 0; const hits = [];
  words.forEach(w => { if (LEX[w]) { s += LEX[w]; hits.push(w); } });
  const p = 1 / (1 + Math.exp(-1.2 * s));
  const label = hits.length === 0 ? "Neutral" : p > .58 ? "Positive" : p < .42 ? "Negative" : "Mixed";
  const ask = /^\s*(write|explain|what|how|why|who|translate|summari[sz]e|tell|make|give|list|can you)\b/i.test(text) || /\?\s*$/.test(text);
  return { label, p, hits, ask, ms: performance.now() - t0 };
}
/* A second on-device model: same word weights, plus rules for negation, strength, contrast and sarcasm. */
function contextReader(text) {
  const w = text.toLowerCase().match(/[a-z']+|[.!?;,]/g) || [], NEG = /^(not|never|no|hardly|isn't|wasn't|don't|didn't|doesn't|aren't|won't|can't|couldn't|wouldn't|without)$/, UP = { very: 1.4, really: 1.4, so: 1.3, extremely: 1.7, absolutely: 1.6, totally: 1.5 }, DOWN = { slightly: .5, somewhat: .6, kinda: .6, fairly: .8, bit: .6 };
  let parts = [], why = [];
  w.forEach((x, i) => { if (x === "but" || x === "however") { if (parts.length) { parts = parts.map(v => v * .4); why.push(`"${x}" means the second half matters more`); } return; } let v = LEX[x]; if (!v) return;
    let near = w.slice(Math.max(0, i - 3), i); const cut = near.map(t => /[.!?;,]/.test(t)).lastIndexOf(true); near = near.slice(cut + 1); const p = near[near.length - 1], neg = near.find(t => NEG.test(t));
    if (UP[p]) { v *= UP[p]; why.push(`"${p}" makes "${x}" stronger`); } else if (DOWN[p]) { v *= DOWN[p]; why.push(`"${p}" makes "${x}" weaker`); } if (neg) { v *= -.7; why.push(`"${neg}" flips "${x}"`); } parts.push(v); });
  let s = parts.reduce((a, b) => a + b, 0);
  if (s > 0 && /\boh,? (great|good|nice|wonderful|perfect|fantastic)\b|just what i needed|yeah,? right|thanks for nothing/i.test(text)) { s = -s; why.push("a phrase that's often sarcastic flips the total"); }
  const p = 1 / (1 + Math.exp(-1.2 * s)); return { label: !parts.length ? "Neutral" : p > .58 ? "Positive" : p < .42 ? "Negative" : "Mixed", p, why };
}
function markWords(text, hits) {
  return esc(text).replace(/[A-Za-z']+/g, w => { const v = LEX[w.toLowerCase()]; return v ? `<mark class="${v < 0 ? "neg" : ""}">${w}</mark>` : w; });
}

/* ---------- widgets ---------- */
const W = {};

W.compare = (el) => {
  const id = uid("cmp");
  const presets = [
    ["Clear review", "I loved this movie. The ending was amazing and the music was brilliant!"],
    ["Negation", "Honestly, this movie was not bad at all."],
    ["Sarcasm", "Oh great, another Monday. Just what I needed."],
    ["Not a review", "Write a haiku about a data centre at night."],
    ["Question", "Why do AI chips need so much cooling?"]
  ];
  const canned = {
    0: "Sentiment: positive. The writer loved the film and praises the ending and music.",
    1: "Sentiment: positive. \"Not bad at all\" is a double negative that means the writer liked it.",
    2: "Sentiment: negative. \"Oh great\" is sarcastic here: the writer is unhappy that it's Monday.",
    3: "Racks hum in the dark,\ncold air chasing warm circuits,\nlight blinks: thinking, still.",
    4: "AI chips do trillions of calculations a second, and nearly all the electricity they use turns into heat. Packed tightly in racks, they'd overheat without fans, chilled air or liquid cooling carrying that heat away."
  };
  el.innerHTML = `<div class="w glass">
    <h3>LLM vs. specialized model</h3>
    <div class="sub">Same input, three kinds of AI. Two tiny ones run on your device and judge feelings. The LLM is a giant general-purpose model.</div>
    <div class="row">${presets.map((p, i) => `<button class="chip" data-p="${i}">${p[0]}</button>`).join("")}</div>
    <label for="${id}-in">Your input</label>
    <textarea id="${id}-in" rows="2">${esc(presets[1][1])}</textarea>
    <div class="row"><button class="btn go" id="${id}-run">Run them all</button><span id="${id}-badge">${llmBadge()}</span></div>
    <div class="duo trio">
      <div class="pane"><header><b>Specialist</b><span id="${id}-st">sentiment only</span></header><div class="verdict" id="${id}-sv">–</div><div class="out" id="${id}-so"></div></div>
      <div class="pane"><header><b>Specialist with context rules</b><span>sentiment only</span></header><div class="verdict" id="${id}-cv">–</div><div class="out" id="${id}-co"></div></div>
      <div class="pane"><header><b>LLM</b><span id="${id}-lt">general purpose</span></header><div class="out" id="${id}-lo">Press Run them all.</div></div>
    </div>
    <div class="working" id="${id}-w" aria-live="polite"><h4>How the specialist decided</h4><p class="tiny">Press Run them all to see its working, step by step.</p></div>
    <details class="spec-about"><summary>What is the specialist, and how does it work?</summary>
      <p>It's a <b>sentiment model</b>: a tiny AI with exactly one job, deciding whether a piece of text sounds <b>positive or negative</b>. Shops use models like this to sort thousands of product reviews in seconds.</p>
      <p><b>What's inside it:</b> a list of ${Object.keys(LEX).length} words, each with a number called a <b>weight</b>. Happy words have positive weights ("amazing" is +2.2). Unhappy words have negative weights ("terrible" is −2.3).</p>
      <ol class="mini-steps"><li><b>Spot words.</b> It looks for words from its list and ignores everything else.</li><li><b>Add the weights.</b> Positive and negative weights are added into one total score.</li><li><b>Turn the score into a confidence.</b> A sigmoid function squashes the total into a percentage from 0 to 100, the same trick a single neuron uses.</li><li><b>Decide.</b> Above 58% means positive, below 42% means negative, in between means mixed. No known words means neutral.</li></ol>
      <p><b>Why it gets fooled:</b> it never reads words together. In "not bad at all" it sees "bad" and misses "not". In "Oh great, another Monday" it sees "great" and misses the sarcasm. The LLM reads the whole sentence, so it understands both.</p>
      <p><b>Why use one at all?</b> It answers in under a millisecond, costs nothing, and runs entirely on your device, so your text never leaves it. Real specialist models work the same way but <i>learn</i> their weights from thousands of labelled examples instead of having them set by hand, and many are extremely accurate at their one job.</p>
      <h5>Its whole vocabulary</h5>
      <div class="lexlist">${Object.entries(LEX).sort((a, b) => b[1] - a[1]).map(([w, v]) => `<span class="${v < 0 ? "neg" : "pos"}">${w} ${v > 0 ? "+" : "−"}${Math.abs(v)}</span>`).join("")}</div>
    </details>
    <p class="tiny" style="margin-top:10px">The specialist only adds up good and bad words, so it's instant and free, but it can't read context. The LLM reads the whole sentence, can do any task, and costs far more to run.</p>
  </div>`;
  const inp = $("#" + id + "-in"); let pi = 1, ctrl = null;
  $$("[data-p]", el).forEach(b => b.onclick = () => { pi = +b.dataset.p; inp.value = presets[pi][1]; $$("[data-p]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); run(); });
  inp.oninput = () => { pi = presets.findIndex(p => p[1] === inp.value); };
  watchLLM(el, () => { $("#" + id + "-badge").innerHTML = llmBadge(); });
  async function run() {
    const text = inp.value.trim(); if (!text) return;
    const r = specialist(text);
    {
      const words = text.toLowerCase().match(/[a-z']+/g) || [], found = words.filter(w => LEX[w]);
      const total = found.reduce((a, w) => a + LEX[w], 0), pct = Math.round(r.p * 100);
      const chip = w => `<span class="${LEX[w] < 0 ? "neg" : "pos"}">${esc(w)} ${LEX[w] > 0 ? "+" : "−"}${Math.abs(LEX[w])}</span>`;
      $("#" + id + "-w").innerHTML = `<h4>How the specialist decided</h4><ol class="mini-steps">
        <li><b>Words it knows:</b> ${found.length ? `<span class="lexlist inline">${found.map(chip).join("")}</span>` : "none. Everything else in your text is invisible to it."}</li>
        ${found.length ? `<li><b>Add the weights:</b> ${found.map(w => (LEX[w] > 0 ? "+" : "−") + Math.abs(LEX[w])).join(" ")} = <b>${total > 0 ? "+" : total < 0 ? "−" : ""}${Math.abs(total).toFixed(1)}</b></li>
        <li><b>Squash into a confidence:</b> σ(1.2 × ${total.toFixed(1)}) = <b>${pct}% positive</b>, which means ${100 - pct}% negative</li>` : ""}
        <li><b>Decide:</b> ${!found.length ? "no known words, so <b>Neutral</b>" : pct > 58 ? `${pct}% is above 58%, so <b>Positive</b>` : pct < 42 ? `${pct}% is below 42%, so <b>Negative</b>` : `${pct}% is between 42% and 58%, so <b>Mixed</b>`}</li>
        <li><b>What it ignored:</b> word order, "not", tone and every word not on its list.${/\b(not|never|no|isn't|wasn't|don't)\b/i.test(text) ? ` Your text has a negation word it can't understand.` : ""}</li></ol>`;
    }
    $("#" + id + "-sv").textContent = r.label + (r.hits.length ? ` (${Math.round((r.label === "Negative" ? 1 - r.p : r.p) * 100)}%)` : "");
    $("#" + id + "-so").innerHTML = markWords(text, r.hits) + (r.ask ? `<br><br><i>I can only rate positive or negative. I can't write, explain or answer questions.</i>` : r.hits.length ? "" : "<br><br><i>No words I know. I'm guessing neutral.</i>");
    $("#" + id + "-st").textContent = r.ms < .1 ? "< 0.1 ms" : r.ms.toFixed(2) + " ms";
    { const c = contextReader(text); $("#" + id + "-cv").textContent = c.label + (c.label === "Neutral" ? "" : ` (${Math.round((c.label === "Negative" ? 1 - c.p : c.p) * 100)}%)`); $("#" + id + "-co").textContent = c.why.length ? "It noticed: " + c.why.join("; ") + "." : "No context clues found, so it only added up the words."; }
    const lo = $("#" + id + "-lo"), lt = $("#" + id + "-lt");
    if (!LLM) {
      lo.textContent = pi >= 0 ? canned[pi] : "A model this general is too big to run inside a web page, so there's no answer for your own text here. The two small models did run on it. Pick a preset to see the kind of answer an LLM gives.";
      lt.textContent = "sample answer"; return;
    }
    if (ctrl) ctrl.abort(); ctrl = new AbortController();
    lo.textContent = "Thinking…"; lt.textContent = "…"; const t0 = performance.now();
    const prompt = `You are the "general-purpose LLM" in a classroom demo for students, shown side by side with a tiny sentiment classifier. Reply to the input below briefly (under 90 words), in plain text with no markdown.\nIf the input is a review, opinion or statement of feeling, begin with "Sentiment: positive", "Sentiment: negative" or "Sentiment: mixed", then one sentence explaining why, pointing out sarcasm or negation if present.\nOtherwise, just do what the input asks, appropriately for students.\n\nInput:\n"""${text}"""`;
    try {
      const res = await LLM(prompt, { modelTier: "default", cache: false, signal: ctrl.signal, onText: ({ text: t }) => { lo.textContent = t; } });
      lo.textContent = res.text; lt.textContent = ((performance.now() - t0) / 1000).toFixed(1) + " s";
    } catch (e) {
      if (e && e.name === "AbortError") return;
      lo.textContent = e && e.code === "rate_limited" ? "The live model is busy. Try again in a moment." : e && e.code === "not_granted" ? "Live AI wasn't allowed for this page. The two small models still work." : "The live model couldn't answer just now.";
      if (e && e.code === "not_granted") { LLM = null; llmState = "off"; document.dispatchEvent(new Event("llm-state")); }
      lt.textContent = "–";
    }
  }
  $("#" + id + "-run").onclick = run;
  onClean(() => ctrl && ctrl.abort());
};

W.agent = (el) => {
  const id = uid("ag");
  const presets = [
    "How many times more electricity could data centres use in 2030 than in 2024? Show the math and name the source.",
    "How many tokens is 'Unbelievably supercharged infrastructure'? Then explain what a token is in one sentence.",
    "Estimate the training FLOPs for a 70-billion-parameter model trained on 1.4 trillion tokens, and say where the rule of thumb comes from."
  ];
  el.innerHTML = `<div class="w glass">
    <h3>Watch an agent work</h3>
    <div class="sub">An agent plans, uses tools, then answers. The built-in agent runs on your device: its tools are real, and simple rules do the planning. With live AI, a language model plans instead.</div>
    <div class="row">${presets.map((p, i) => `<button class="chip" data-p="${i}">Example ${i + 1}</button>`).join("")}</div>
    <label for="${id}-in">Task for the agent</label>
    <textarea id="${id}-in" rows="2">${esc(presets[0])}</textarea>
    <div class="row"><button class="btn go" id="${id}-rec">Run built-in agent</button><button class="btn" id="${id}-run" ${LLM ? "" : "hidden"}>Run with live AI</button></div>
    <div class="row tiny">Tools: <code>calculator</code> <code>tokenize</code> <code>lookup_fact</code></div>
    <div class="flow" id="${id}-flow" aria-live="polite"></div>
  </div>`;
  const flow = $("#" + id + "-flow"), inp = $("#" + id + "-in"); let ctrl = null, n = 0, timers = [];
  $$("[data-p]", el).forEach(b => b.onclick = () => { inp.value = presets[+b.dataset.p]; });
  watchLLM(el, () => { $("#" + id + "-run").hidden = !LLM; });
  function step(kind, title, body, pre) {
    const d = document.createElement("div"); d.className = "step " + kind;
    d.innerHTML = `<div class="ic">${kind === "tool" ? "⚙" : kind === "ans" ? "✓" : kind === "err" ? "!" : ++n}</div><div><h5></h5>${pre ? "<pre></pre>" : "<p></p>"}</div>`;
    $("h5", d).textContent = title; $(pre ? "pre" : "p", d).textContent = body;
    const ans = $(".step.ans", flow); if (ans && kind !== "ans") flow.insertBefore(d, ans); else flow.appendChild(d);
    flow.scrollTop = flow.scrollHeight; return d;
  }
  const calc = expr => { const e = String(expr).replace(/,/g, "").replace(/\^/g, "**").replace(/×/g, "*"); if (!/^[\d\s+\-*/().eE]+$/.test(e)) throw new Error("Only numbers and + - * / ( ) ^ are allowed"); const v = Function('"use strict";return (' + e + ")")(); if (!isFinite(v)) throw new Error("Not a finite number"); return v; };
  const lookup = q => { const ws = String(q).toLowerCase().split(/\W+/).filter(Boolean); return window.FACTS.map(f => ({ f, s: ws.filter(w => (f.k + " " + f.v).toLowerCase().includes(w)).length })).filter(x => x.s).sort((a, b) => b.s - a.s).slice(0, 2).map(x => ({ fact: x.f.v, source: S[x.f.s].org + ", " + S[x.f.s].t + " (" + S[x.f.s].y + ")" })); };
  const tools = [
    { name: "calculator", description: "Evaluate an arithmetic expression. Supports + - * / ( ) and ^ for powers, and scientific notation like 7e10.", inputSchema: { type: "object", properties: { expression: { type: "string" } }, required: ["expression"] },
      execute: ({ expression }) => { const s = step("tool", "calculator", "", true); try { const v = calc(expression); $("pre", s).textContent = expression + "\n= " + v.toPrecision(6); return { result: v }; } catch (e) { $("pre", s).textContent = expression + "\n→ " + e.message; throw e; } } },
    { name: "tokenize", description: "Split text into tokens using this site's simplified, illustrative subword tokenizer. Returns the tokens and count.", inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] },
      execute: ({ text }) => { const t = tokenize(String(text)); step("tool", "tokenize", JSON.stringify(t) + "\n→ " + t.length + " tokens", true); return { tokens: t, count: t.length, note: "Simplified illustrative tokenizer, not a production vocabulary." }; } },
    { name: "lookup_fact", description: "Look up sourced facts from this educational site about AI energy use, data centres, water, minerals, compute trends, costs and key papers. Pass a few keywords.", inputSchema: { type: "object", properties: { topic: { type: "string" } }, required: ["topic"] },
      execute: ({ topic }) => { const r = lookup(topic); step("tool", "lookup_fact", "“" + topic + "”\n→ " + (r.length ? r.map(x => x.fact + " [" + x.source + "]").join("\n→ ") : "no match"), true); return { results: r }; } }
  ];
  async function run() {
    timers.forEach(clearTimeout); flow.innerHTML = ""; n = 0;
    const task = inp.value.trim(); if (!task) return;
    step("", "Task received", task);
    if (!LLM) { builtIn(); return; }
    const ans = step("ans", "Answer", "Thinking…");
    if (ctrl) ctrl.abort(); ctrl = new AbortController();
    const prompt = `You are an AI agent in a classroom demo showing how agents use tools. Solve the task below for a student. Use the tools whenever they help: use lookup_fact for any statistic (never rely on memory for numbers), calculator for any arithmetic, tokenize for token questions. After using tools, write a short final answer (under 110 words), plain text, no markdown, and name the source of any statistic.\n\nTask: ${task}`;
    try {
      const res = await LLM(prompt, { modelTier: "default", cache: false, signal: ctrl.signal, tools, onText: ({ text }) => { $("p", ans).textContent = text; } });
      $("p", ans).textContent = res.text;
    } catch (e) {
      if (e && e.name === "AbortError") return;
      ans.className = "step err"; $("h5", ans).textContent = "Couldn't finish";
      $("p", ans).textContent = e && e.code === "rate_limited" ? "The live model is busy. Try again shortly." : "The live model couldn't complete this run. Press Run built-in agent, which works without it.";
    }
  }
  /* Planner made of plain rules. It reads the task, chooses real tools, and uses their results. */
  function plan(task) {
    const q = [], T = tools.reduce((o, t) => (o[t.name] = t.execute, o), {}), num = t => +String(t).replace(/,/g, ""), say = (t, b) => q.push(() => step("", t, b)), fin = b => q.push(() => step("ans", "Answer", typeof b === "function" ? b() : b));
    const par = task.match(/([\d.,]+)[\s-]*(trillion|billion|million)[\s-]*param/i), tk = task.match(/([\d.,]+)[\s-]*(trillion|billion|million)[\s-]*tokens/i), E = { trillion: 12, billion: 9, million: 6 };
    if (par && tk) { let v; const N = num(par[1]) + "e" + E[par[2].toLowerCase()], D = num(tk[1]) + "e" + E[tk[2].toLowerCase()]; say("Plan", "I see a parameter count and a token count. I need the rule that connects them, then a multiplication."); q.push(() => T.lookup_fact({ topic: "training flops rule" })); q.push(() => { v = T.calculator({ expression: `6 * ${N} * ${D}` }).result; }); fin(() => `About ${v.toExponential(1).replace("e+", " × 10^")} FLOPs. The rule of thumb is 6 × parameters × tokens, from the scaling-laws paper by Kaplan and colleagues.`); return q; }
    const yrs = [...new Set(task.match(/\b(2024|2025|2030)\b/g) || [])].sort();
    if (yrs.length === 2 && /electric|power|energy/i.test(task) && /data cent/i.test(task)) { const f = []; let v; say("Plan", `I need the ${yrs[0]} and ${yrs[1]} figures from a source, then I'll divide.`); yrs.forEach(y => q.push(() => { const r = T.lookup_fact({ topic: `data centre electricity ${y} global${y === "2030" ? " projection" : ""}` }).results.find(x => x.fact.includes(y)); f.push([num(r.fact.match(/([\d,]+)(?: to [\d,]+)? TWh/)[1]), r.source]); })); q.push(() => { v = T.calculator({ expression: `${f[1][0]} / ${f[0][0]}` }).result; }); fin(() => `About ${v.toFixed(1)} times: ${f[1][0]} TWh in ${yrs[1]} divided by ${f[0][0]} TWh in ${yrs[0]}. Source: ${f[1][1]}.`); return q; }
    const quo = task.match(/['"“‘](.+)['"”’]/);
    if (/token/i.test(task) && quo) { let c; say("Plan", "There's a quoted phrase and a question about tokens. I'll use the tokenizer."); q.push(() => { c = T.tokenize({ text: quo[1] }).count; }); fin(() => `${c} tokens with this site's simplified tokenizer. A token is a chunk of text, often a whole word or part of one, that a language model reads as a single unit.`); return q; }
    const ex = task.replace(/\b(times|multiplied by)\b/gi, "*").replace(/\b(divided by|over)\b/gi, "/").replace(/\bplus\b/gi, "+").replace(/\bminus\b/gi, "-").replace(/(\d)\s*x\s*(?=\d)/gi, "$1*").replace(/÷/g, "/").replace(/−/g, "-").match(/\(*\s*\d[\d.,]*(?:\s*\)*\s*[-+*\/^×]\s*\(*\s*\d[\d.,]*)+\s*\)*/);
    if (ex) { let v; say("Plan", "This contains arithmetic. A calculator is more reliable than guessing."); q.push(() => { try { v = T.calculator({ expression: ex[0].trim().replace(/[.,]$/, "") }).result; } catch (e) { v = null; } }); fin(() => v === null ? "The calculator couldn't read that expression. Check the brackets." : `The answer is ${(+v.toPrecision(12)).toLocaleString("en-US", { maximumFractionDigits: 6 })}.`); return q; }
    const stop = new Set("the a an of in on to and or for is are was were be how many much more what which who when does do did can could use uses used using it its this that than with then show name source about tell me explain why from by at i you".split(" ")), key = task.toLowerCase().match(/[a-z0-9]+/g).filter(x => !stop.has(x) && x.length > 1), hit = lookup(key.join(" ")).filter(x => { const t = x.fact.toLowerCase(); return key.filter(k => t.includes(k.replace(/s$/, ""))).length >= Math.min(2, key.length); });
    if (hit.length) { let r; say("Plan", `I'll search the site's sourced facts for: ${key.slice(0, 6).join(", ")}.`); q.push(() => { r = T.lookup_fact({ topic: key.join(" ") }).results; }); fin(() => `The closest fact I found: ${hit[0].fact} Source: ${hit[0].source}.`); return q; }
    say("Plan", "I checked my rules: arithmetic, tokens, training compute, and this site's facts. None match this task."); fin("I can't do this one. That's the limit of planning with fixed rules, and it's why modern agents use a language model to plan. Try a sum like (19 + 23) * 4, or ask about data centre water, jobs or prices."); return q;
  }
  function builtIn() {
    if (ctrl) ctrl.abort(); timers.forEach(clearTimeout); timers = []; flow.innerHTML = ""; n = 0; const task = inp.value.trim(); if (!task) return;
    [() => step("", "Task received", task), ...plan(task)].forEach((f, i) => timers.push(setTimeout(f, reduce ? 0 : i * 750)));
  }
  $("#" + id + "-run").onclick = run;
  $("#" + id + "-rec").onclick = builtIn;
  onClean(() => { ctrl && ctrl.abort(); timers.forEach(clearTimeout); });
};

W.tokens = (el) => {
  const id = uid("tk"), hues = ["54,226,212", "91,140,255", "255,107,87", "255,194,75", "195,139,255"];
  el.innerHTML = `<div class="w glass"><h3>Tokenizer</h3><div class="sub">Watch text turn into the chunks a language model reads.</div>
    <label for="${id}-in">Type anything</label><textarea id="${id}-in" rows="2">Unbelievably, the transformer learned 2025 new words!</textarea>
    <div class="row"><label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="${id}-ids"> Show token IDs</label></div>
    <div class="readout" id="${id}-r"></div><div class="tok" id="${id}-out"></div>
    <p class="tiny" style="margin-top:12px">A simplified illustration. Real tokenizers learn their pieces from data, so the exact splits differ.</p></div>`;
  const inp = $("#" + id + "-in"), out = $("#" + id + "-out"), ids = $("#" + id + "-ids");
  const upd = () => {
    const t = tokenize(inp.value);
    out.classList.toggle("ids", ids.checked);
    out.innerHTML = t.map((x, i) => `<span style="background:rgba(${hues[i % 5]},.2);box-shadow:inset 0 -2px 0 rgba(${hues[i % 5]},.7)" data-id="${tokId(x)}">${esc(x.replace(/ /g, "·"))}</span>`).join("");
    $("#" + id + "-r").innerHTML = `<b>${t.length}</b> tokens &nbsp; <b>${inp.value.length}</b> characters`;
  };
  inp.oninput = upd; ids.onchange = upd; upd();
};

const CORPUS = `the cat sat on the mat . the cat chased the mouse . the dog chased the ball . the dog ate the bone .
peanut butter and jelly is a great sandwich . peanut butter and jelly is my favourite lunch . peanut butter and banana is tasty too .
the robot picked up the ball . the robot learned to walk . the robot learned to sort fruit . the robot helped the scientist .
the computer learned from examples . the computer learned to read . the computer found a pattern in the data .
the data centre uses a lot of electricity . the data centre needs cooling water . the data centre is full of computers .
the model predicts the next word . the model learned from text . the model makes mistakes sometimes .
the sun is a star . the moon goes around the earth . the earth goes around the sun .
i like to read books . i like to play outside . i like to learn new things .`;
function buildModel() {
  const toks = CORPUS.replace(/\n/g, " ").split(/\s+/).filter(Boolean), m = {};
  for (let i = 0; i < toks.length - 1; i++) { const a = toks[i], b = toks[i + 1]; (m[a] = m[a] || {})[b] = (m[a][b] || 0) + 1; }
  const m2 = {};
  for (let i = 0; i < toks.length - 2; i++) { const a = toks[i] + " " + toks[i + 1], b = toks[i + 2]; (m2[a] = m2[a] || {})[b] = (m2[a][b] || 0) + 1; }
  return { m, m2 };
}
const NW = buildModel();
W.nextword = (el, opt) => {
  const id = uid("nw"), kid = !!opt.kid;
  const starts = ["peanut butter and", "the robot", "the cat", "the data centre", "the computer", "i like to"];
  el.innerHTML = `<div class="w glass"><h3>${kid ? "Guess the next word" : "Next-token prediction"}</h3>
    <div class="sub">${kid ? "A tiny chatbot brain trained on 30 short sentences. Tap a word, or let it choose." : "A tiny model trained on about 30 sentences. It looks at the last two words and scores every possible next word."}</div>
    <div class="row">${starts.map(s => `<button class="chip" data-s="${s}">${s}…</button>`).join("")}</div>
    <div class="gen" id="${id}-g" aria-live="polite"></div>
    <div class="cand" id="${id}-c"></div>
    <div style="margin-top:12px"><label for="${id}-t">${kid ? "Surprise level" : "Temperature"}: <b id="${id}-tv">1.0</b></label><input type="range" id="${id}-t" min="0.2" max="2.5" step="0.1" value="1"></div>
    <div class="row"><button class="btn go" id="${id}-p">${kid ? "Let it choose" : "Sample next token"}</button><button class="btn" id="${id}-a">Write 6 more</button><button class="btn" id="${id}-r">Start over</button></div></div>`;
  let words = ["peanut", "butter", "and"], base = 3, timer = 0;
  const T = () => +$("#" + id + "-t").value;
  function dist() {
    const k2 = words.slice(-2).join(" "), k1 = words[words.length - 1];
    const c = NW.m2[k2] || NW.m[k1]; if (!c) return [];
    const ent = Object.entries(c).map(([w, n]) => [w, Math.pow(n, 1 / T())]);
    const z = ent.reduce((s, e) => s + e[1], 0);
    return ent.map(([w, v]) => [w, v / z]).sort((a, b) => b[1] - a[1]);
  }
  function draw() {
    const g = $("#" + id + "-g");
    g.innerHTML = words.slice(0, base).map(esc).join(" ") + " " + words.slice(base).map(w => `<em>${esc(w)}</em>`).join(" ");
    const d = dist(), c = $("#" + id + "-c");
    if (!d.length || words[words.length - 1] === ".") {
      c.innerHTML = `<p class="tiny">${words[words.length - 1] === "." ? "Sentence finished. Start over or pick a new beginning." : "This tiny model has never seen anything after these words. Real LLMs learn from trillions of tokens, so they always have a guess."}</p>`; return;
    }
    c.innerHTML = d.slice(0, 6).map(([w, p]) => `<button data-w="${esc(w)}"><span>${w === "." ? "(end)" : esc(w)}</span><div class="t"><i style="width:${(p * 100).toFixed(1)}%"></i></div><span class="tiny">${Math.round(p * 100)}%</span></button>`).join("");
    $$("button", c).forEach(b => b.onclick = () => { words.push(b.dataset.w); draw(); });
  }
  function sample() { const d = dist(); if (!d.length || words[words.length - 1] === ".") return false; let r = Math.random(); for (const [w, p] of d) { r -= p; if (r <= 0) { words.push(w); break; } } if (r > 0) words.push(d[0][0]); draw(); return true; }
  $$("[data-s]", el).forEach(b => b.onclick = () => { clearTimeout(timer); words = b.dataset.s.split(" "); base = words.length; draw(); });
  $("#" + id + "-p").onclick = sample;
  $("#" + id + "-a").onclick = () => { let k = 0; const go = () => { if (k++ < 6 && sample()) timer = setTimeout(go, reduce ? 0 : 350); }; go(); };
  $("#" + id + "-r").onclick = () => { clearTimeout(timer); words = words.slice(0, base); draw(); };
  $("#" + id + "-t").oninput = e => { $("#" + id + "-tv").textContent = (+e.target.value).toFixed(1); draw(); };
  onClean(() => clearTimeout(timer));
  draw();
};

W.sorter = (el, opt) => {
  const id = uid("so"), kid = !!opt.kid;
  el.innerHTML = `<div class="w glass"><h3>${kid ? "Fruit sorter" : "Train a perceptron"}</h3>
    <div class="sub">${kid ? "Red dots are apples, blue dots are blueberries. Tap the box to add fruit." : "Two features, two classes, one neuron. Click to add points, then train with the perceptron learning rule."}</div>
    <canvas id="${id}-cv" aria-label="Scatter plot of two classes with a learned boundary"></canvas>
    <div class="row"><button class="chip" id="${id}-a" aria-pressed="true">Add ${kid ? "apples" : "class A"}</button><button class="chip" id="${id}-b" aria-pressed="false">Add ${kid ? "blueberries" : "class B"}</button></div>
    <div class="row"><button class="btn go" id="${id}-l">${kid ? "Learn!" : "Train"}</button><button class="btn" id="${id}-x">Clear</button><button class="btn" id="${id}-s">Reset example</button></div>
    <div class="readout" id="${id}-r"></div></div>`;
  const cv = $("#" + id + "-cv"); let cls = 1, pts = [], w = [0, 0, 0], ep = 0, t = 0;
  const seed = () => { pts = []; for (let i = 0; i < 9; i++) { pts.push({ x: .58 + Math.random() * .36, y: .55 + Math.random() * .38, c: 1 }); pts.push({ x: .06 + Math.random() * .36, y: .06 + Math.random() * .4, c: -1 }); } w = [(Math.random() - .5), (Math.random() - .5), 0]; ep = 0; };
  const pred = p => (w[0] * p.x + w[1] * p.y + w[2]) >= 0 ? 1 : -1;
  const acc = () => pts.length ? pts.filter(p => pred(p) === p.c).length / pts.length : 0;
  function draw() {
    const { c, w: W0, h } = canvasFit(cv, 300);
    const cell = 14;
    for (let x = 0; x < W0; x += cell) for (let y = 0; y < h; y += cell) { const p = { x: (x + cell / 2) / W0, y: 1 - (y + cell / 2) / h }; c.fillStyle = pred(p) > 0 ? "rgba(255,107,87,.07)" : "rgba(91,140,255,.08)"; c.fillRect(x, y, cell, cell); }
    if (Math.abs(w[1]) > 1e-6 || Math.abs(w[0]) > 1e-6) {
      c.strokeStyle = "#EAF0FA"; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath();
      if (Math.abs(w[1]) > Math.abs(w[0])) { const y0 = -(w[2]) / w[1], y1 = -(w[0] + w[2]) / w[1]; c.moveTo(0, (1 - y0) * h); c.lineTo(W0, (1 - y1) * h); }
      else { const x0 = -(w[2]) / w[0], x1 = -(w[1] + w[2]) / w[0]; c.moveTo(x0 * W0, h); c.lineTo(x1 * W0, 0); }
      c.stroke(); c.setLineDash([]);
    }
    for (const p of pts) { c.beginPath(); c.arc(p.x * W0, (1 - p.y) * h, 7, 0, 7); c.fillStyle = p.c > 0 ? "#FF6B57" : "#5B8CFF"; c.fill(); c.lineWidth = pred(p) === p.c ? 1.5 : 3; c.strokeStyle = pred(p) === p.c ? "rgba(255,255,255,.6)" : "#FFC24B"; c.stroke(); }
    c.fillStyle = "#9AA7C2"; c.font = "12px Atkinson Hyperlegible, sans-serif"; c.fillText(kid ? "bigger →" : "feature 1 →", W0 - 80, h - 8); c.save(); c.translate(14, 80); c.rotate(-Math.PI / 2); c.fillText(kid ? "redder →" : "feature 2 →", 0, 0); c.restore();
    $("#" + id + "-r").innerHTML = `Correct: <b>${Math.round(acc() * 100)}%</b> &nbsp; Passes: <b>${ep}</b>${ep >= 40 && acc() < 1 ? ` &nbsp; <span style="color:#FFC24B">${kid ? "A straight line can't separate these!" : "Not linearly separable: one neuron can't solve this."}</span>` : ""}`;
  }
  function train() {
    clearTimeout(t); let k = 0;
    const go = () => {
      let err = 0; for (const p of pts) { if (pred(p) !== p.c) { err++; w[0] += .1 * p.c * p.x; w[1] += .1 * p.c * p.y; w[2] += .1 * p.c; } }
      ep++; draw(); if (err && ++k < 40) t = setTimeout(go, reduce ? 0 : 90);
    }; go();
  }
  cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); pts.push({ x: (e.clientX - r.left) / r.width, y: 1 - (e.clientY - r.top) / r.height, c: cls }); draw(); };
  const setC = v => { cls = v; $("#" + id + "-a").setAttribute("aria-pressed", v > 0); $("#" + id + "-b").setAttribute("aria-pressed", v < 0); };
  $("#" + id + "-a").onclick = () => setC(1); $("#" + id + "-b").onclick = () => setC(-1);
  $("#" + id + "-l").onclick = train;
  $("#" + id + "-x").onclick = () => { clearTimeout(t); pts = []; ep = 0; draw(); };
  $("#" + id + "-s").onclick = () => { clearTimeout(t); seed(); draw(); };
  const ro = new ResizeObserver(draw); ro.observe(cv);
  onClean(() => { clearTimeout(t); ro.disconnect(); });
  seed(); draw();
};

W.attention = (el) => {
  const id = uid("at");
  const S1 = "The robot picked up the ball because it was light".split(" "), S2 = "The robot picked up the ball because it was strong".split(" ");
  const special = { 0: { 7: { 5: .58, 1: .12, 9: .1, 8: .06 } }, 1: { 7: { 1: .6, 5: .1, 9: .12, 8: .06 } } };
  let s = 0, q = 7;
  el.innerHTML = `<div class="w glass"><h3>Attention, visualized</h3><div class="sub">Click any word. Brighter words are the ones it "attends to."</div>
    <div class="row"><button class="chip" data-s="0" aria-pressed="true">…it was light</button><button class="chip" data-s="1" aria-pressed="false">…it was strong</button></div>
    <div class="attn" id="${id}-w"></div><div class="readout" id="${id}-r"></div>
    <p class="tiny" style="margin-top:10px">Illustrative weights, set by hand to show the idea. Real models learn many attention patterns at once (multiple heads in every layer).</p></div>`;
  function weights() {
    const words = s ? S2 : S1, sp = special[s][q];
    const raw = words.map((_, i) => sp ? (sp[i] || .015) : i === q ? .3 : Math.abs(i - q) === 1 ? .16 : .04);
    const z = raw.reduce((a, b) => a + b, 0); return raw.map(v => v / z);
  }
  function draw() {
    const words = s ? S2 : S1, wt = weights(), mx = Math.max(...wt);
    $("#" + id + "-w").innerHTML = words.map((w, i) => `<button data-i="${i}" class="${i === q ? "q" : ""}" style="background:color-mix(in srgb, var(--lv) ${Math.round(wt[i] / mx * 70)}%, transparent)">${esc(w)}</button>`).join("");
    $$("#" + id + "-w button", el).forEach(b => b.onclick = () => { q = +b.dataset.i; draw(); });
    const top = wt.map((v, i) => [v, i]).filter(x => x[1] !== q).sort((a, b) => b[0] - a[0])[0];
    $("#" + id + "-r").innerHTML = `“<b>${esc(words[q])}</b>” pays most attention to “<b>${esc(words[top[1]])}</b>” (${Math.round(top[0] * 100)}%).`;
  }
  $$("[data-s]", el).forEach(b => b.onclick = () => { s = +b.dataset.s; $$("[data-s]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); q = 7; draw(); });
  draw();
};

W.neuron = (el) => {
  const id = uid("ne");
  const ins = [["Sunny outside", .9], ["Friends are going", .7], ["Homework done", .2]], ws = [2, 1.5, 2.5];
  el.innerHTML = `<div class="w glass"><h3>A single neuron</h3><div class="sub">Should I go to the beach? Inputs are 0 to 1. Weights say how much each one matters.</div>
    ${ins.map((x, i) => `<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px">
      <div><label for="${id}-x${i}">${x[0]}: <b id="${id}-xv${i}"></b></label><input type="range" id="${id}-x${i}" min="0" max="1" step="0.05" value="${x[1]}"></div>
      <div><label for="${id}-w${i}">Weight: <b id="${id}-wv${i}"></b></label><input type="range" id="${id}-w${i}" min="-4" max="4" step="0.1" value="${ws[i]}"></div></div>`).join("")}
    <div><label for="${id}-b">Bias: <b id="${id}-bv"></b></label><input type="range" id="${id}-b" min="-6" max="3" step="0.1" value="-3"></div>
    <p class="formula" id="${id}-f"></p>
    <div class="bars"><div class="b"><span>Output</span><div class="t"><i id="${id}-o"></i></div><span class="v" id="${id}-ov"></span></div></div>
    <div class="verdict" id="${id}-v" style="margin-top:8px"></div></div>`;
  const upd = () => {
    let z = +$("#" + id + "-b").value; const parts = [];
    for (let i = 0; i < 3; i++) { const x = +$("#" + id + "-x" + i).value, w = +$("#" + id + "-w" + i).value; z += x * w; parts.push(`${w.toFixed(1)}×${x.toFixed(2)}`); $("#" + id + "-xv" + i).textContent = x.toFixed(2); $("#" + id + "-wv" + i).textContent = w.toFixed(1); }
    const b = +$("#" + id + "-b").value; $("#" + id + "-bv").textContent = b.toFixed(1);
    const o = 1 / (1 + Math.exp(-z));
    $("#" + id + "-f").textContent = `σ(${parts.join(" + ")} ${b < 0 ? "−" : "+"} ${Math.abs(b).toFixed(1)}) = σ(${z.toFixed(2)}) = ${o.toFixed(2)}`;
    $("#" + id + "-o").style.width = (o * 100) + "%"; $("#" + id + "-ov").textContent = o.toFixed(2);
    $("#" + id + "-v").textContent = o > .5 ? "Go to the beach" : "Stay home";
  };
  $$("input", el).forEach(i => i.oninput = upd); upd();
};

W.gradient = (el) => {
  const id = uid("gd");
  const f = x => .15 * x * x + .9 * Math.sin(1.6 * x) + 1.6, df = x => .3 * x + 1.44 * Math.cos(1.6 * x);
  el.innerHTML = `<div class="w glass"><h3>Gradient descent</h3><div class="sub">The curve is the loss. The ball is the current weight. Each step rolls it downhill by (learning rate × slope). Click the curve to move the start.</div>
    <canvas id="${id}-cv" aria-label="Loss curve with a ball descending"></canvas>
    <div style="margin-top:10px"><label for="${id}-lr">Learning rate: <b id="${id}-lv">0.30</b></label><input type="range" id="${id}-lr" min="0.02" max="2" step="0.02" value="0.3"></div>
    <div class="row"><button class="btn go" id="${id}-run">Run 25 steps</button><button class="btn" id="${id}-st">One step</button><button class="btn" id="${id}-re">Reset</button></div>
    <div class="readout" id="${id}-r"></div></div>`;
  const cv = $("#" + id + "-cv"); let x = -3.4, trail = [x], k = 0, t = 0;
  const lr = () => +$("#" + id + "-lr").value;
  function draw() {
    const { c, w, h } = canvasFit(cv, 240), X = v => (v + 4.5) / 9 * w, Y = v => h - 16 - (v / 5.2) * (h - 32);
    c.strokeStyle = "rgba(255,255,255,.12)"; c.beginPath(); c.moveTo(0, h - 16); c.lineTo(w, h - 16); c.stroke();
    c.strokeStyle = "#5B8CFF"; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i <= 200; i++) { const v = -4.5 + 9 * i / 200; i ? c.lineTo(X(v), Y(f(v))) : c.moveTo(X(v), Y(f(v))); } c.stroke();
    c.strokeStyle = "rgba(255,194,75,.7)"; c.lineWidth = 1.5; c.beginPath(); trail.forEach((v, i) => { const cx = Math.max(-4.5, Math.min(4.5, v)); i ? c.lineTo(X(cx), Y(f(cx))) : c.moveTo(X(cx), Y(f(cx))); }); c.stroke();
    trail.forEach(v => { const cx = Math.max(-4.5, Math.min(4.5, v)); c.fillStyle = "rgba(255,194,75,.6)"; c.beginPath(); c.arc(X(cx), Y(f(cx)), 3, 0, 7); c.fill(); });
    const cx = Math.max(-4.5, Math.min(4.5, x)); c.fillStyle = "#FF6B57"; c.shadowColor = "#FF6B57"; c.shadowBlur = 16; c.beginPath(); c.arc(X(cx), Y(f(cx)) - 8, 8, 0, 7); c.fill(); c.shadowBlur = 0;
    $("#" + id + "-r").innerHTML = `Step <b>${k}</b> &nbsp; weight <b>${x.toFixed(2)}</b> &nbsp; loss <b>${f(x).toFixed(3)}</b>${Math.abs(x) > 4.5 ? ` &nbsp; <span style="color:#FFC24B">Overshot off the chart: learning rate too big!</span>` : ""}`;
  }
  const one = () => { x = x - lr() * df(x); trail.push(x); k++; draw(); };
  $("#" + id + "-st").onclick = one;
  $("#" + id + "-run").onclick = () => { clearTimeout(t); let n = 0; const go = () => { one(); if (++n < 25 && Math.abs(x) < 50) t = setTimeout(go, reduce ? 0 : 110); }; go(); };
  $("#" + id + "-re").onclick = () => { clearTimeout(t); x = -3.4; trail = [x]; k = 0; draw(); };
  $("#" + id + "-lr").oninput = e => { $("#" + id + "-lv").textContent = (+e.target.value).toFixed(2); };
  cv.onpointerdown = e => { const r = cv.getBoundingClientRect(); clearTimeout(t); x = (e.clientX - r.left) / r.width * 9 - 4.5; trail = [x]; k = 0; draw(); };
  const ro = new ResizeObserver(draw); ro.observe(cv); onClean(() => { clearTimeout(t); ro.disconnect(); });
  draw();
};

W.flops = (el) => {
  const id = uid("fl");
  const fields = [["n", "Parameters (billions)", 70], ["d", "Training tokens (billions)", 1400], ["c", "Number of accelerators", 1024], ["p", "Peak per chip (TFLOP/s, your assumption)", 1000], ["u", "Utilization, MFU (%)", 40]];
  el.innerHTML = `<div class="w glass"><h3>Training compute estimator</h3><div class="sub">Uses the C ≈ 6·N·D rule of thumb. Hardware numbers are inputs you choose, not specs of any product.</div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">${fields.map(f => `<div><label for="${id}-${f[0]}">${f[1]}</label><input type="number" id="${id}-${f[0]}" value="${f[2]}" min="0" step="any"></div>`).join("")}</div>
    <div class="readout" id="${id}-r" style="margin-top:14px;display:grid;gap:6px"></div></div>`;
  const sup = n => { const e = Math.floor(Math.log10(n)), m = n / 10 ** e; return `${m.toFixed(2)} × 10<sup>${e}</sup>`; };
  const upd = () => {
    const v = k => Math.max(0, +$("#" + id + "-" + k).value || 0);
    const N = v("n") * 1e9, D = v("d") * 1e9, C = 6 * N * D, thr = v("c") * v("p") * 1e12 * v("u") / 100;
    const days = thr ? C / thr / 86400 : 0, ratio = N ? D / N : 0;
    $("#" + id + "-r").innerHTML = C ? `<div>Compute: <b>${sup(C)}</b> FLOPs</div><div>Wall-clock time: <b>${days < 1 ? (days * 24).toFixed(1) + " hours" : days.toFixed(1) + " days"}</b></div><div>Tokens per parameter: <b>${ratio.toFixed(1)}</b> ${ratio < 15 ? "(fewer than the ~20 Chinchilla suggests: undertrained for its size)" : ratio > 30 ? "(more than ~20: smaller model, extra data, cheaper to run later)" : "(close to the ~20 compute-optimal rule)"}</div>` : "Enter positive numbers.";
  };
  $$("input", el).forEach(i => i.oninput = upd); upd();
};

W.energy = (el, opt) => {
  const id = uid("en"); let tab = 0;
  const tabs = ["World", "United States", "Inside a data centre", "Scale"];
  el.innerHTML = `<div class="w glass"><h3>AI and electricity</h3><div class="sub">Data-centre electricity use. TWh = terawatt-hours, a billion kilowatt-hours.</div>
    <div class="row" role="tablist">${tabs.map((t, i) => `<button class="chip" role="tab" data-t="${i}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
    <div id="${id}-b"></div></div>`;
  const bar = (l, v, max, txt, col) => `<div class="b"><span>${l}</span><div class="t"><i style="width:${v / max * 100}%;${col ? "background:" + col : ""}"></i></div><span class="v">${txt}</span></div>`;
  function draw() {
    const b = $("#" + id + "-b");
    if (tab === 0) b.innerHTML = `<div class="bars">${bar("2024", 415, 1000, "415")}${bar("2025", 485, 1000, "485")}${bar("2030 (projected)", 950, 1000, "~950", "repeating-linear-gradient(90deg,var(--lv) 0 8px,transparent 8px 12px)")}</div>
      <p class="tiny" style="margin-top:10px">Global data centres, TWh per year. 2024 was about 1.5% of world electricity; 2030 would be just under 3%, slightly more than Japan uses today. Sources: IEA, Energy and AI (2025) and Key Questions on Energy and AI (2026).</p>`;
    else if (tab === 1) b.innerHTML = `<div class="bars">${bar("2014", 58, 600, "58")}${bar("2023", 176, 600, "176")}
      <div class="b"><span>2028 (range)</span><div class="t" style="position:relative"><i style="width:${325 / 6}%"></i><i style="position:absolute;top:0;left:${325 / 6}%;width:${(580 - 325) / 6}%;background:repeating-linear-gradient(90deg,var(--lv) 0 6px,transparent 6px 10px);border-radius:0 7px 7px 0"></i></div><span class="v">325–580</span></div></div>
      <p class="tiny" style="margin-top:10px">U.S. data centres, TWh per year. 2023 was 4.4% of U.S. electricity; 2028 projected at 6.7% to 12%. Source: Lawrence Berkeley National Laboratory for the U.S. Department of Energy (2024).</p>`;
    else if (tab === 2) b.innerHTML = `<div class="bars">${bar("Servers", 60, 100, "~60%")}
      <div class="b"><span>Cooling</span><div class="t" style="position:relative"><i style="width:7%"></i><i style="position:absolute;top:0;left:7%;width:23%;background:repeating-linear-gradient(90deg,var(--pulse) 0 6px,transparent 6px 10px);border-radius:0 7px 7px 0"></i></div><span class="v">7–30%+</span></div>
      ${bar("Storage", 5, 100, "~5%")}${bar("Networking", 5, 100, "up to 5%")}</div>
      <p class="tiny" style="margin-top:10px">Share of a data centre's electricity. Cooling is about 7% in efficient hyperscale sites and over 30% in less efficient enterprise sites. Source: IEA, Energy and AI (2025).</p>`;
    else {
      b.innerHTML = `<label for="${id}-s">Size: <b id="${id}-sv"></b></label><input type="range" id="${id}-s" min="1" max="20" step="1" value="1"><div class="dots" id="${id}-d" aria-hidden="true"></div><div class="readout" id="${id}-h"></div>
      <p class="tiny" style="margin-top:10px">Each square is about 20,000 homes. A typical AI-focused data centre uses as much electricity as 100,000 households; the largest under construction will use 20 times as much. Source: IEA, Energy and AI (2025).</p>`;
      const s = $("#" + id + "-s"), u = () => { const m = +s.value; $("#" + id + "-sv").textContent = m === 1 ? "typical AI data centre" : m === 20 ? "largest being built (20×)" : m + "× typical"; $("#" + id + "-d").innerHTML = "<i></i>".repeat(5 * m); $("#" + id + "-h").innerHTML = `≈ <b>${(m * 100000).toLocaleString()}</b> households' worth of electricity`; };
      s.oninput = u; u();
    }
  }
  $$("[data-t]", el).forEach(x => x.onclick = () => { tab = +x.dataset.t; $$("[data-t]", el).forEach(y => y.setAttribute("aria-pressed", y === x)); draw(); });
  draw();
};

W.minerals = (el, opt) => {
  const id = uid("mi"), kid = !!opt.kid, M = window.MINERALS;
  el.innerHTML = `<div class="w glass"><h3>${kid ? "What AI is made of" : "Minerals in a data centre"}</h3>
    <div class="sub">${kid ? "Tap a tile." : "Tap a tile. The red strip shows how much of U.S. use is met by imports."}</div>
    <div class="minerals">${M.map((m, i) => `<button class="min" data-i="${i}" aria-pressed="${i === 0}"><b>${m.sym}</b><small>${m.n}</small>${kid ? "" : `<span class="fill" style="width:${typeof m.imp === "number" ? m.imp : 45}%"></span>`}</button>`).join("")}</div>
    <div class="mdetail" id="${id}-d" aria-live="polite"></div>
    <p class="tiny" style="margin-top:10px">Source: U.S. Geological Survey, Key Minerals in Data Centers (2025), using Mineral Commodity Summaries 2025.</p></div>`;
  const show = i => {
    const m = M[i];
    $("#" + id + "-d").innerHTML = `<h4>${esc(m.n)} (${m.sym})</h4><p style="margin:0 0 6px">${esc(kid ? m.kid : "Used for: " + m.part + ".")}</p>${kid ? "" : `<p class="tiny" style="margin:0">U.S. net import reliance: <b style="color:var(--ink)">${m.imp}%</b>${m.imp === 0 ? " (the U.S. produces enough of its own)" : m.imp === 100 ? " (all of it imported)" : ""}</p>`}`;
    $$(".min", el).forEach(b => b.setAttribute("aria-pressed", b.dataset.i == i));
  };
  $$(".min", el).forEach(b => b.onclick = () => show(+b.dataset.i)); show(0);
};

W.timeline = (el) => {
  const id = uid("tl");
  el.innerHTML = `<div class="tl" id="${id}" tabindex="0" aria-label="AI history timeline">${window.TIMELINE.map(e => `<article><span class="y">${e.y}</span><h4>${esc(e.h)}</h4><p>${esc(e.p)}</p>${e.s ? `<a class="s" href="${S[e.s].url}" target="_blank" rel="noopener">${esc(S[e.s].org)}</a>` : ""}</article>`).join("")}</div>
    <div class="row"><button class="btn sm" id="${id}-p" aria-label="Previous">Earlier</button><button class="btn sm" id="${id}-n" aria-label="Next">Later</button></div>`;
  const tl = $("#" + id), by = d => tl.scrollBy({ left: d * (tl.querySelector("article").offsetWidth + 14), behavior: reduce ? "auto" : "smooth" });
  $("#" + id + "-p").onclick = () => by(-1); $("#" + id + "-n").onclick = () => by(1);
  tl.onkeydown = e => { if (e.key === "ArrowRight") { by(1); e.preventDefault(); } if (e.key === "ArrowLeft") { by(-1); e.preventDefault(); } };
};

const ICON = {
  phone: `<rect x="50" y="20" width="50" height="110" rx="10" fill="none" stroke="var(--lv)" stroke-width="3"/><path d="M62 50h26M62 62h20M62 74h24" stroke="#9AA7C2" stroke-width="3" stroke-linecap="round"/>`,
  net: `<path d="M10 90 C50 40 100 140 140 70" fill="none" stroke="var(--lv)" stroke-width="3"/><path d="M10 105 C50 55 100 155 140 85" fill="none" stroke="#5B8CFF" stroke-width="2" opacity=".7"/><circle cx="75" cy="92" r="5" fill="#EAF0FA"/>`,
  dc: `<rect x="20" y="50" width="110" height="80" fill="none" stroke="var(--lv)" stroke-width="3"/><path d="M20 50 75 22 130 50" fill="none" stroke="var(--lv)" stroke-width="3"/>${[0,1,2,3].map(i => `<rect x="${34 + i * 24}" y="70" width="14" height="44" rx="2" fill="#5B8CFF" opacity=".7"/>`).join("")}<path d="M90 22v-12M98 18l8-8" stroke="#FFC24B" stroke-width="3"/>`,
  cool: `<circle cx="75" cy="75" r="44" fill="none" stroke="var(--lv)" stroke-width="3"/>${[0,1,2].map(i => `<path d="M75 75 L${75 + 40 * Math.cos(i * 2.09)} ${75 + 40 * Math.sin(i * 2.09)}" stroke="#5B8CFF" stroke-width="10" stroke-linecap="round"/>`).join("")}<circle cx="75" cy="75" r="7" fill="#EAF0FA"/>`,
  rack: `<rect x="40" y="14" width="70" height="122" rx="6" fill="none" stroke="var(--lv)" stroke-width="3"/>${[0,1,2,3,4,5].map(i => `<rect x="48" y="${22 + i * 19}" width="54" height="13" rx="2" fill="#0B1224" stroke="#5B8CFF"/><circle cx="94" cy="${28.5 + i * 19}" r="2.5" fill="#36E2D4"/>`).join("")}`,
  chip: `<rect x="40" y="40" width="70" height="70" rx="8" fill="none" stroke="var(--lv)" stroke-width="3"/>${[0,1,2,3,4].map(i => `<path d="M${50 + i * 12.5} 40v-16M${50 + i * 12.5} 110v16M40 ${50 + i * 12.5}h-16M110 ${50 + i * 12.5}h16" stroke="#9AA7C2" stroke-width="3"/>`).join("")}<rect x="58" y="58" width="34" height="34" fill="#5B8CFF" opacity=".5"/>`,
  ans: `<rect x="18" y="40" width="114" height="70" rx="16" fill="none" stroke="var(--lv)" stroke-width="3"/>${[0,1,2,3,4].map(i => `<rect x="${30 + i * 19}" y="66" width="14" height="18" rx="4" fill="${i < 3 ? "var(--lv)" : "rgba(255,255,255,.15)"}"/>`).join("")}`
};
const JOURNEY = [
  ["phone", "Your device", "Your phone or laptop", "You type a question. Your device turns the words into data and sends it out over Wi-Fi or a mobile network. It doesn't do the heavy thinking itself."],
  ["net", "The network", "Thousands of kilometres", "Your request races through fibre-optic cables as pulses of light, often under oceans, to a data centre that may be in another state or country. Fibre optics rely on germanium, a mineral the U.S. fully imports (USGS)."],
  ["dc", "The data centre", "A building the size of a warehouse", "A huge building full of computers. A typical AI-focused one uses as much electricity as 100,000 households; the largest being built will use 20 times more (IEA, 2025)."],
  ["cool", "The cooling", "Keeping it from overheating", "Almost all that electricity ends up as heat. Cooling takes about 7% of a data centre's electricity in efficient sites and over 30% in less efficient ones (IEA). Many sites use water, especially on hot days (IEEE Spectrum)."],
  ["rack", "The server rack", "A cabinet taller than you", "Your request is sent to a rack of servers packed with AI accelerators. Servers use around 60% of a data centre's electricity (IEA)."],
  ["chip", "The chip", "Smaller than your palm", "An AI chip such as a GPU has billions of transistors etched into silicon. It does thousands of multiplications at once, which is what neural networks are made of."],
  ["ans", "The answer", "Back to you, one token at a time", "The model predicts the next token, then the next, and streams them back to your screen. Every new token repeats a pass through the chip, so longer answers take more energy."]
];
W.journey = (el) => {
  const id = uid("jo"); let i = 0;
  el.innerHTML = `<div class="w glass journey"><div class="jtrack" role="tablist">${JOURNEY.map((j, k) => `<button role="tab" data-k="${k}" aria-pressed="${!k}"><b>${k + 1}</b>${j[1]}</button>`).join("")}</div>
    <div class="jstage" id="${id}-s" aria-live="polite"></div>
    <div class="row"><button class="btn sm" id="${id}-p">Back</button><button class="btn sm go" id="${id}-n">Next stop</button></div></div>`;
  const show = () => {
    const j = JOURNEY[i];
    $("#" + id + "-s").innerHTML = `<svg viewBox="0 0 150 150" aria-hidden="true">${ICON[j[0]]}</svg><div><div class="scale">${j[2]}</div><h4>${j[1]}</h4><p style="margin:0">${esc(j[3])}</p></div>`;
    $$("[data-k]", el).forEach(b => b.setAttribute("aria-pressed", +b.dataset.k === i));
    $("#" + id + "-p").disabled = i === 0; $("#" + id + "-n").textContent = i === JOURNEY.length - 1 ? "Start again" : "Next stop";
  };
  $$("[data-k]", el).forEach(b => b.onclick = () => { i = +b.dataset.k; show(); });
  $("#" + id + "-p").onclick = () => { if (i) { i--; show(); } };
  $("#" + id + "-n").onclick = () => { i = (i + 1) % JOURNEY.length; show(); };
  show();
};

W.nest = (el) => {
  const id = uid("ns");
  const info = [["Artificial intelligence", "The whole field: machines doing tasks that normally take human intelligence. Includes old rule-based systems too."],
    ["Machine learning", "AI that learns patterns from data instead of following hand-written rules."],
    ["Deep learning", "Machine learning with many-layered neural networks. Behind chatbots, image generators and speech recognition."]];
  el.innerHTML = `<div class="w glass"><h3>Nested ideas</h3><div class="sub">Tap a circle.</div>
    <div class="nest">
      <div data-n="0" style="inset:0;background:rgba(91,140,255,.08)">AI</div>
      <div data-n="1" style="inset:18%;background:rgba(54,226,212,.1)">Machine learning</div>
      <div data-n="2" style="inset:38%;background:rgba(255,107,87,.16);padding-top:12%">Deep learning</div>
    </div><div class="mdetail" id="${id}-d"></div></div>`;
  const show = k => { $("#" + id + "-d").innerHTML = `<h4>${info[k][0]}</h4><p style="margin:0">${info[k][1]}</p>`; $$("[data-n]", el).forEach(d => d.classList.toggle("on", +d.dataset.n === k)); };
  $$("[data-n]", el).forEach(d => d.onclick = e => { e.stopPropagation(); show(+d.dataset.n); });
  show(2);
};

W.reading = (el) => {
  el.innerHTML = `<div class="w glass reading"><h3>Reading list</h3><ol style="padding-left:22px;margin:10px 0 0">${window.READING.map(k => `<li><a href="${S[k].url}" target="_blank" rel="noopener">${esc(S[k].t)}</a><br><span class="tiny">${esc(S[k].org)}, ${S[k].y}</span></li>`).join("")}</ol></div>`;
};

W.quiz = (el, opt) => {
  const Q = LV[opt.level].quiz; let right = 0, done = 0;
  el.innerHTML = `<div class="quiz">${Q.map((q, i) => `<div class="qcard" data-q="${i}"><h4>${i + 1}. ${esc(q.q)}</h4><div class="opts">${q.a.map((a, j) => `<button data-a="${j}">${esc(a)}</button>`).join("")}</div><div class="why" aria-live="polite"></div></div>`).join("")}<div class="score" aria-live="polite"></div></div>`;
  $$(".qcard", el).forEach(card => {
    const q = Q[+card.dataset.q];
    $$("[data-a]", card).forEach(b => b.onclick = () => {
      if (card.dataset.done) return; card.dataset.done = 1; done++;
      const ok = +b.dataset.a === q.c; if (ok) right++;
      b.classList.add(ok ? "right" : "wrong"); $$("[data-a]", card)[q.c].classList.add("right");
      $(".why", card).textContent = (ok ? "Correct. " : "Not quite. ") + q.why;
      if (done === Q.length) {
        $(".score", el).innerHTML = `You got ${right} of ${Q.length}. ${right === Q.length ? "Perfect. Try the next level up." : "Reread the sections you missed, then try again."} <button class="btn sm" type="button" id="qretry">Try again</button>`;
        const best = store.get("quiz", {}); if ((best[opt.level] ?? -1) < right) { best[opt.level] = right; store.set("quiz", best); } updateMeter(opt.level);
        $("#qretry").onclick = () => W.quiz(el, opt);
      }
    });
  });
};

/* ---------- deep-dive pages ---------- */
const X = window.EXPLORE;
function xhero(k, ringsN) {
  const P = X[k];
  return `<section class="lvhero" style="--lv:${P.hue}">${rings(ringsN)}<div class="wrap">
    <span class="age">${esc(P.name)} · ${esc(P.ages)}</span><h1>${esc(P.hero)}</h1><p>${esc(P.sub)}</p>
    <div class="levelswitch">${["uses", "costs", "choose", "debates"].filter(o => o !== k).map(o => `<a href="#${o}">${esc(X[o].name)}</a>`).join("")}</div>
  </div></section>`;
}
const sec = (id, h, body, w, wopt) => w
  ? `<section class="sec" id="s-${id}"><div class="txt"><h2>${h}</h2>${body}</div><div class="wid" data-w="${w}" data-opt='${JSON.stringify(wopt || {})}'></div></section>`
  : `<section class="sec solo" id="s-${id}"><div class="txt">${h ? `<h2>${h}</h2>` : ""}${body}</div></section>`;
const checked = () => `<p class="tiny">Prices checked ${window.CHECKED}. They change often: follow the source links for today's numbers.</p>`;

function usesView() {
  const used = [], U = X.uses;
  const introH = cite(U.intro, used);
  const cards = U.sectors.map(s => `<article class="sector" data-kind="${s.kind}">
    <header><h3>${esc(s.n)}</h3><span class="tag t-${s.kind.toLowerCase()}">${s.kind === "Both" ? "Specialist + generalist" : s.kind}</span></header>
    <p><b>What it does.</b> ${esc(s.ex)}</p><p><b>Evidence.</b> ${cite(s.ev, used)}</p><p class="lim"><b>Limit.</b> ${esc(s.lim)}</p></article>`).join("");
  return xhero("uses", 1) + `<div class="wrap">
    ${sec("intro", "Where AI shows up", introH)}
    <section class="band" style="border:0;padding-top:40px"><h2>Ten fields, ten examples</h2>
      <p class="intro">Filter by the kind of AI doing the work. Specialists are trained for one job; generalists are large language models adapted to many.</p>
      <div class="row" id="sec-f">${["All", "Specialist", "Generalist"].map((f, i) => `<button class="chip" data-f="${f}" aria-pressed="${!i}">${f}</button>`).join("")}</div>
      <div class="sectors">${cards}</div></section>
    ${sec("spot", "Spot the AI", `<p>Not everything electronic is AI. The test: did it <b>learn from data</b>, or does it just follow fixed rules a person wrote? Sort these everyday things.</p>`, "isai")}
  </div>${sourcesBand(used)}`;
}

function costsView() {
  const used = [];
  const hidden = [["Electricity", "Data centres used about 485 TWh in 2025, and AI-focused ones grew about 50% in a year. [@iea26]"], ["Water", "U.S. data centres directly consumed about 17.5 billion gallons in 2023. [@spectrum]"], ["Chips and minerals", "The U.S. fully imports several minerals that chips need, including gallium and germanium. [@usgsDC]"], ["Legal costs", "Anthropic's book-piracy settlement was $1.5 billion, the largest copyright class-action settlement in U.S. history. [@bartz]"], ["People", "Human reviewers rate answers for fine-tuning, and safety teams test models before release. [@ouyang]"], ["Grid upgrades", "About 20% of planned data-centre projects could be delayed by grid connection limits. [@iea25]"]];
  return xhero("costs", 2) + `<div class="wrap">
    ${sec("train", "Training a frontier model", cite(`<p>Training means renting or buying thousands of AI chips and running them for weeks or months. Stanford's AI Index estimates that the computing alone for OpenAI's GPT-4 cost about $78 million, and for Google's Gemini Ultra about $191 million. [@aiindex24] The original 2017 transformer cost around $900. [@aiindex13]</p>
      <p>Not every model needs that much. DeepSeek reported that the reasoning-training stage of its R1 model cost about $300,000, though that was built on top of an existing base model whose own training cost far more. [@sciam] Estimates like these count compute only, not salaries, data, or failed experiments.</p>`, used), "traincost")}
    ${sec("invest", "Who's paying for it", cite(`<p>Private AI investment is enormous and concentrated. In 2025, U.S. AI investment reached about $286 billion, versus about $21 billion in Europe and $12 billion in China. [@aiindex26] A year earlier, U.S. private AI investment was $109 billion. [@aiindex]</p>`, used), "invest")}
    ${sec("tokens", "Paying per token", cite(`<p>Apps and developers pay through an <b>API</b>, priced per million tokens, with separate prices for what you send in (input) and what the model writes back (output). Output costs more because the prompt is processed all at once, while each output token is generated one at a time with its own pass through the model.</p>
      <p>The spread is huge: the cheapest models cost cents per million tokens, the most capable cost dollars. Anthropic's Claude Haiku 5.5 is $0.10 in and $0.50 out, while Claude Fable 5.2 is $8 and $40. [@claudePricing] OpenAI's range runs from $0.10 / $0.50 to $8 / $40, [@openaiPricing] and Google's Gemini from $0.25 / $1.50 to $2 / $12. [@geminiPricing] Batch requests, which wait for spare capacity, are about half price. [@claudePricing]</p>`, used) + checked(), "cost")}
    ${sec("subs", "Subscriptions", cite(`<p>Most people pay a flat monthly fee instead. The big three all have a free tier and a roughly $20 plan: Claude Pro is $20 a month ($17 if paid yearly), [@claudePlans] ChatGPT Plus is $20, [@chatgptPlus] and Google AI Pro is $19.99. [@googlePlans] There are cheaper and pricier tiers too, from ChatGPT Go at $8 [@chatgptGo] to power-user plans at $100 to $200 or more. [@claudePlans] [@chatgptPricing]</p>
      <p>Which is better value depends on how much you use it. A light user is better off on a free plan or paying per token. A heavy user who'd spend more than $20 a month on tokens is better off subscribing. Try the calculator to see where your break-even is.</p>`, used) + checked())}
    ${sec("falling", "Prices are falling fast", cite(`<p>The cost of a given level of AI keeps collapsing. Running a model as capable as GPT-3.5 fell from about $20 to $0.07 per million tokens in under two years, a drop of more than 280 times. [@aiindex] Energy per task is also falling quickly. [@iea26] But cheaper AI gets used far more, so total spending and electricity use are still rising.</p>`, used))}
    ${sec("hidden", "The costs you don't see on the bill", `<div class="grid3">${hidden.map(h => `<div class="pill-card"><h4>${h[0]}</h4><p>${cite(h[1], used)}</p></div>`).join("")}</div>`)}
  </div>${sourcesBand(used)}`;
}

function chooseView() {
  const used = [], C = X.choose;
  const rows = window.PLANS.map(p => `<tr><td><b>${esc(p.co)}</b><br><span class="tiny">${esc(p.by)}</span></td><td>${esc(p.free)}</td><td>${esc(p.paid)}</td><td>${esc(p.api)}</td><td>${esc(p.open)}</td><td>${esc(p.note)}${cite(" [@" + p.s + "]", used)}</td></tr>`).join("");
  const ahead = cite(`<p>Rankings change month to month, and no single model is best at everything. On the crowd-sourced Arena leaderboard, Anthropic's top model led as of March 2026, trailed closely by xAI, Google and OpenAI. [@techreview26] The gaps are small: the top U.S. model led the top Chinese model by 2.7%, [@aiindex26] and the best closed model led the best open model by 3.3%. [@aiindex26tech]</p>
      <p>In practice, the differences that matter most are often not raw intelligence but price, speed, how the app fits your workflow, privacy settings, and which features (coding tools, image generation, research mode, integrations) come with each plan.</p>`, used);
  const steps = window.AGENT_STEPS.map(s => `<li><b>${esc(s[0])}.</b> ${cite(s[1], used)}</li>`).join("");
  cite("[@claudePricing] [@openaiPricing] [@geminiPricing]", used);
  return xhero("choose", 2) + `<div class="wrap">
    <p class="disclose">${esc(C.disclosure)}</p>
    ${sec("glance", "At a glance", `<div class="scroll"><table class="stack plans"><thead><tr><th>Option</th><th>Free tier</th><th>Paid plans</th><th>API price range (per million tokens in / out)</th><th>Open weights?</th><th>Notes</th></tr></thead><tbody>${rows}</tbody></table></div>` + checked())}
    ${sec("ahead", "Who's ahead?", ahead)}
    ${sec("tiers", "Bigger vs. standard model", `<p>Every company sells several sizes. Bigger models usually reason better on hard problems but are slower and cost more. With live AI connected, you can compare two real models here. Without it, you get a tiny language model that trains on your device: raise its memory, and its sentences get smoother, but it also copies more of what it read.</p>`, "tiers")}
    ${sec("pick", "Which should I use?", `<p>Answer three questions for a starting point. The best test is always to try the same real task in two or three options.</p>`, "picker")}
    ${sec("build", "Build your own agent", `<p>Building an agent is the best way to understand how AI really works. Here's the path from easiest to most powerful.</p><ol class="steps">${steps}</ol>`, "agentcode")}
    ${sec("test", "How to compare them yourself", `<div class="grid3">
      <div class="pill-card"><h4>Use your own task</h4><p>Benchmarks are averages. Paste the same real homework question, email or bug into each and compare.</p></div>
      <div class="pill-card"><h4>Check the facts</h4><p>Ask for sources and open them. Every model can still make things up.</p></div>
      <div class="pill-card"><h4>Read the privacy settings</h4><p>Check whether your chats can be used for training, and turn that off if you want.</p></div>
      <div class="pill-card"><h4>Watch the limits</h4><p>Free and paid plans cap how much you can use. Heavy users hit limits fast.</p></div>
      <div class="pill-card"><h4>Mind your age</h4><p>Most services require users to be at least 13, and some 18. Check before signing up.</p></div>
      <div class="pill-card"><h4>Don't lock in</h4><p>Prices and rankings move monthly. Skills like clear prompting and checking work carry over to any tool.</p></div>
    </div>`)}
  </div>${sourcesBand(used)}`;
}

function debatesView() {
  const used = [];
  const cards = window.DEBATES.map((d, i) => `<article class="debate" id="d-${d.id}">
    <button class="dhead" aria-expanded="${i === 0}" aria-controls="dp-${d.id}"><span class="dn">${i + 1}</span><h3>${esc(d.h)}</h3><span class="chev" aria-hidden="true">+</span></button>
    <div class="dpanel" id="dp-${d.id}" ${i === 0 ? "" : "hidden"}>
      <p class="dnow">${cite(d.now, used)}</p>
      <div class="sides"><div class="side yes"><h4>The case for</h4><ul>${d.yes.map(y => `<li>${cite(y, used)}</li>`).join("")}</ul></div>
        <div class="side no"><h4>The case against</h4><ul>${d.no.map(y => `<li>${cite(y, used)}</li>`).join("")}</ul></div></div>
      <p class="dev"><b>What the evidence says.</b> ${cite(d.ev, used)}</p>
      <div class="dq"><h4>Talk about it</h4><ul>${d.q.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div>
      <div class="stance"><label for="st-${d.id}">Where do you stand right now?</label><input type="range" id="st-${d.id}" min="0" max="100" value="50"><div class="tiny stv"><span>Strongly against</span><b>Unsure</b><span>Strongly for</span></div></div>
    </div></article>`).join("");
  return xhero("debates", 3) + `<div class="wrap" style="padding-block:40px 20px">
    <p class="intro" style="max-width:70ch">The "case for" side always argues <i>yes</i> to the question in the heading. Both sides are written as their strongest supporters would put them. They're not this site's opinion. Your stance slider stays on this page and isn't saved or sent anywhere.</p>
    <div class="row"><button class="btn sm" id="d-open">Open all</button><button class="btn sm" id="d-close">Close all</button></div>
    <div class="debates">${cards}</div></div>${sourcesBand(used)}`;
}

function missionView() {
  const used = [];
  const stats = [[53, "%", "of people adopted generative AI within three years, faster than the PC or the internet", "aiindex26"], [54, "%", "of U.S. teens already use chatbots for schoolwork", "pewTeens"], [40, "%", "of jobs worldwide are exposed to AI, almost", "imf"], [170, "M", "new jobs expected by 2030, many needing new skills", "wef"]];
  const pillars = [["Understand", "How AI actually works, from a single neuron to a data centre, at the depth that fits you."], ["Use", "How to get real help from AI for learning, creating and building, and how to check its work."], ["Question", "Who benefits, who pays, and what's fair. Both sides of every big debate, with the evidence."], ["Build", "How to make your own tools and agents, so you're shaping the technology, not just using it."]];
  const promises = [["Free, always", "No paywalls, no ads, no sign-up needed to learn."], ["Sourced, always", "Every fact links to a government agency, university, international body, official document or peer-reviewed paper."], ["Honest about limits", "AI makes mistakes. We say so, and teach how to check."], ["Fair on the arguments", "We lay out the strongest case on each side and let you decide."], ["Safe by design", "No accounts, no personal data. Progress stays in your own browser."], ["For every learner", "Four depths, read-aloud, adjustable text and a patient tutor, so nobody is left out."]];
  const body = `
  <section class="mhero"><canvas id="mnet" aria-hidden="true"></canvas><div class="wrap">
    <span class="age">Our mission</span>
    <h1 class="decode">Every young person deserves to understand the technology shaping their future.</h1>
    <p>AI is changing how people learn, work and make decisions faster than schools can update their textbooks. Latent exists so the next generation doesn't just keep up with that change, but leads it: understanding how AI works, using it well, questioning it wisely, and building what comes next.</p>
    <div class="cta"><a class="btn go" href="#primary">Start learning</a><a class="btn" href="#debates">See the big debates</a></div>
  </div></section>
  <div class="wrap">
    <section class="band" style="border:0"><h2>Why now</h2>
      <p class="intro">The tools arrived before the lessons did.</p>
      <div class="mstats">${stats.map(x => `<div class="mstat"><b class="count" data-to="${x[0]}" data-suf="${x[1]}">0${x[1]}</b><p>${esc(x[2])}${cite(" [@" + x[3] + "]", used)}</p></div>`).join("")}</div>
      <div class="txt" style="max-width:70ch;margin-top:28px">${cite(`<p>Employers already say the biggest barrier to adapting is skills: 63% name the skills gap as their main obstacle. [@wef] Early research suggests the first workers to feel AI's effects are the youngest ones, just starting their careers. [@canaries] Meanwhile Stanford's AI Index notes that AI and computer science education is growing, but with real gaps in who gets access. [@aiindex]</p>
      <p>Understanding AI is becoming as basic as reading a chart or spotting a fake headline. It shouldn't depend on which school you go to or what your family can afford.</p>`, used)}</div>
    </section>
    <section class="band"><h2>What every learner should be able to do</h2>
      <div class="pillars">${pillars.map((p, i) => `<article class="pillar" style="--i:${i}"><span class="pn">${i + 1}</span><h3>${p[0]}</h3><p>${p[1]}</p></article>`).join("")}</div>
    </section>
    <section class="band"><h2>Our promises</h2>
      <div class="grid3">${promises.map(p => `<div class="pill-card"><h4>${p[0]}</h4><p>${p[1]}</p></div>`).join("")}</div>
    </section>
    <section class="band"><h2>Who it's for</h2>
      <div class="teasers">
        <a href="#primary" style="--c:#FFC24B"><h3>Students</h3><p>Pick your level, try the demos, earn a badge for each level, and ask the tutor anything.</p></a>
        <a href="#lab" style="--c:#36E2D4"><h3>Teachers</h3><p>Ready-made lessons by age, live demos to project in class, quizzes and discussion questions on every debate.</p></a>
        <a href="#choose" style="--c:#5B8CFF"><h3>Parents</h3><p>Plain-language guides to what kids are using, what it costs, and how to keep them safe.</p></a>
      </div>
    </section>
    <section class="band mclose"><h2>The future isn't something that happens to you.</h2><p class="intro">It's something you can understand, question and build. Start wherever you are.</p>
      <div class="cta"><a class="btn go" href="#primary">I'm new to this</a><a class="btn" href="#high">I know the basics</a><a class="btn" href="#university">Take me deep</a></div></section>
  </div>`;
  return body + sourcesBand(used);
}

function sourcesView() {
  const all = Object.keys(S).sort((a, b) => S[a].y - S[b].y || S[a].t.localeCompare(S[b].t));
  return `<section class="lvhero"><div class="wrap"><span class="age">Reference</span><h1>All sources</h1><p>${all.length} sources from government agencies, international bodies, universities, research institutes, official company documentation and peer-reviewed papers, oldest first.</p></div></section>
  <section class="band srcs"><div class="wrap"><ol>${all.map(srcItem).join("")}</ol></div></section>`;
}

function bindExplore(r) {
  if (r === "uses") $$("#sec-f .chip").forEach(b => b.onclick = () => {
    $$("#sec-f .chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".sector").forEach(c => { c.hidden = b.dataset.f !== "All" && c.dataset.kind !== b.dataset.f && c.dataset.kind !== "Both"; });
  });
  if (r === "debates") {
    const set = (h, open) => { h.setAttribute("aria-expanded", open); $("#" + h.getAttribute("aria-controls")).hidden = !open; h.querySelector(".chev").textContent = open ? "−" : "+"; };
    $$(".dhead").forEach(h => { set(h, h.getAttribute("aria-expanded") === "true"); h.onclick = () => set(h, h.getAttribute("aria-expanded") !== "true"); });
    $("#d-open").onclick = () => $$(".dhead").forEach(h => set(h, true));
    $("#d-close").onclick = () => $$(".dhead").forEach(h => set(h, false));
    $$(".stance input").forEach(i => { const lab = ["Strongly against", "Leaning against", "Unsure", "Leaning for", "Strongly for"]; const u = () => { i.parentElement.querySelector(".stv b").textContent = lab[Math.min(4, Math.floor(+i.value / 20))]; }; i.oninput = u; u(); });
  }
}

/* ---------- new widgets ---------- */
W.isai = (el, opt) => {
  const items = X.uses.everyday; let right = 0, done = 0;
  el.innerHTML = `<div class="w glass"><h3>Is it AI?</h3><div class="sub">Tap AI or Not AI for each one.</div><div class="isai">${items.map((it, i) => `<div class="iq" data-i="${i}"><span>${esc(it[0])}</span><div><button class="chip" data-a="1">AI</button><button class="chip" data-a="0">Not AI</button></div><p class="tiny" hidden></p></div>`).join("")}</div><div class="score" aria-live="polite"></div></div>`;
  $$(".iq", el).forEach(row => {
    const it = items[+row.dataset.i];
    $$("[data-a]", row).forEach(b => b.onclick = () => {
      if (row.dataset.done) return; row.dataset.done = 1; done++;
      const ok = (b.dataset.a === "1") === it[1]; if (ok) right++;
      b.classList.add(ok ? "right" : "wrong");
      const p = $("p", row); p.hidden = false; p.textContent = (ok ? "Yes. " : "Not quite. ") + (it[1] ? "It's AI: " : "Not AI: ") + it[2];
      if (done === items.length) $(".score", el).textContent = `${right} of ${items.length} right.`;
    });
  });
};

W.cost = (el) => {
  const id = uid("co");
  el.innerHTML = `<div class="w glass"><h3>API cost calculator</h3><div class="sub">Monthly cost of the same workload on each model. A short chat message is roughly a few hundred tokens.</div>
    <div class="row3">
      <div><label for="${id}-r">Requests per day</label><input type="number" id="${id}-r" value="50" min="0"></div>
      <div><label for="${id}-i">Input tokens each</label><input type="number" id="${id}-i" value="1500" min="0"></div>
      <div><label for="${id}-o">Output tokens each</label><input type="number" id="${id}-o" value="500" min="0"></div>
    </div>
    <div class="row"><label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="${id}-b"> Batch pricing (about half price, slower)</label></div>
    <div class="row">${["Homework helper", "Chatbot for a club", "Business app"].map((p, i) => `<button class="chip" data-p="${i}">${p}</button>`).join("")}</div>
    <div class="bars" id="${id}-out"></div><p class="tiny" id="${id}-n"></p></div>`;
  const pre = [[20, 800, 400], [300, 1200, 300], [20000, 2000, 600]];
  const upd = () => {
    const r = Math.max(0, +$("#" + id + "-r").value || 0), i = Math.max(0, +$("#" + id + "-i").value || 0), o = Math.max(0, +$("#" + id + "-o").value || 0), b = $("#" + id + "-b").checked ? .5 : 1;
    const rows = window.PRICES.map(p => ({ p, c: 30 * r * (i * p.i + o * p.o) / 1e6 * b })).sort((a, z) => a.c - z.c), mx = Math.max(...rows.map(x => x.c), 20);
    const fmt = c => c < .01 ? "<$0.01" : c < 100 ? "$" + c.toFixed(2) : "$" + Math.round(c).toLocaleString();
    $("#" + id + "-out").innerHTML = rows.map(x => `<div class="b"><span>${esc(x.p.m)}</span><div class="t"><i style="width:${Math.max(.5, x.c / mx * 100)}%;background:${x.c > 20 ? "var(--pulse)" : "var(--lv)"}"></i></div><span class="v">${fmt(x.c)}</span></div>`).join("");
    const tok = 30 * r * (i + o);
    $("#" + id + "-n").textContent = `≈ ${tok.toLocaleString()} tokens a month. Red bars cost more than a typical $20 monthly subscription. List prices checked ${window.CHECKED}.`;
  };
  $$("input", el).forEach(x => x.oninput = upd);
  $$("[data-p]", el).forEach(b => b.onclick = () => { const v = pre[+b.dataset.p]; $("#" + id + "-r").value = v[0]; $("#" + id + "-i").value = v[1]; $("#" + id + "-o").value = v[2]; upd(); });
  upd();
};

W.traincost = (el) => {
  const d = [["Transformer (2017)", 900], ["GPT-4 (2023)", 78e6], ["Gemini Ultra (2023)", 191e6]], L = v => Math.log10(v) / Math.log10(3e8) * 100;
  const f = v => v >= 1e6 ? "$" + (v / 1e6).toFixed(0) + "M" : "$" + v.toLocaleString();
  el.innerHTML = `<div class="w glass"><h3>Estimated training compute cost</h3><div class="sub">Logarithmic scale: each step is 10 times more.</div>
    <div class="bars">${d.map(x => `<div class="b"><span>${x[0]}</span><div class="t"><i style="width:${L(x[1])}%"></i></div><span class="v">${f(x[1])}</span></div>`).join("")}</div>
    <div class="scaleaxis tiny"><span>$1</span><span>$1K</span><span>$1M</span><span>$300M</span></div>
    <p class="tiny" style="margin-top:10px">Compute only. Sources: Stanford AI Index 2024.</p></div>`;
};

W.invest = (el) => {
  const d = [["United States", 285.88], ["Europe", 20.92], ["China", 12.41]];
  el.innerHTML = `<div class="w glass"><h3>AI investment in 2025</h3><div class="sub">Billions of U.S. dollars.</div>
    <div class="bars">${d.map(x => `<div class="b"><span>${x[0]}</span><div class="t"><i style="width:${x[1] / 2.9}%"></i></div><span class="v">$${x[1].toFixed(0)}B</span></div>`).join("")}</div>
    <p class="tiny" style="margin-top:10px">Source: Stanford AI Index 2026.</p></div>`;
};

W.tiers = el => { let mode = null; const pick = () => { const m = LLM ? "live" : "local"; if (m === mode) return; mode = m; if (LLM) tiersLive(el); else W.ngram(el); }; watchLLM(el, pick); pick(); };
const tiersLive = (el) => {
  const id = uid("ti");
  const presets = ["A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost? Explain briefly.", "Explain why the sky is blue in two sentences.", "Write a 4-line poem about a GPU that dreams."];
  el.innerHTML = `<div class="w glass"><h3>Standard vs. more capable model</h3><div class="sub">Both answers come from Claude models of different sizes, live.</div>
    <div class="row">${presets.map((p, i) => `<button class="chip" data-p="${i}">${["Trick question", "Explain", "Creative"][i]}</button>`).join("")}</div>
    <label for="${id}-in">Question</label><textarea id="${id}-in" rows="2">${esc(presets[0])}</textarea>
    <div class="row"><button class="btn go" id="${id}-run">Ask both</button><span id="${id}-badge">${llmBadge()}</span></div>
    <div class="duo"><div class="pane"><header><b>Standard</b><span id="${id}-at">–</span></header><div class="out" id="${id}-a"></div></div>
    <div class="pane"><header><b>More capable</b><span id="${id}-bt">–</span></header><div class="out" id="${id}-b"></div></div></div>
    <p class="tiny" style="margin-top:10px">Watch the timing. Bigger models often take longer and cost more per token, in exchange for better answers on hard problems.</p></div>`;
  const inp = $("#" + id + "-in"); let ctrls = [];
  $$("[data-p]", el).forEach(b => b.onclick = () => { inp.value = presets[+b.dataset.p]; });
  watchLLM(el, () => { $("#" + id + "-badge").innerHTML = llmBadge(); });
  const one = async (tier, out, tm) => {
    const c = new AbortController(); ctrls.push(c); const t0 = performance.now();
    out.textContent = "Thinking…"; tm.textContent = "…";
    try {
      const r = await LLM(`Answer the question below for a student, in under 80 words, plain text, no markdown.\n\nQuestion: ${inp.value.trim()}`, { modelTier: tier, cache: false, signal: c.signal, onText: ({ text }) => { out.textContent = text; } });
      out.textContent = r.text; tm.textContent = ((performance.now() - t0) / 1000).toFixed(1) + " s";
    } catch (e) { if (e && e.name === "AbortError") return; out.textContent = e && e.code === "rate_limited" ? "Busy. Try again shortly." : "Couldn't answer just now."; tm.textContent = "–"; }
  };
  $("#" + id + "-run").onclick = () => {
    if (!inp.value.trim()) return;
    ctrls.forEach(c => c.abort()); ctrls = [];
    one("default", $("#" + id + "-a"), $("#" + id + "-at")); one("complex", $("#" + id + "-b"), $("#" + id + "-bt"));
  };
  onClean(() => ctrls.forEach(c => c.abort()));
};

W.picker = (el) => {
  const id = uid("pk");
  const Q = [["What do you mostly want to do?", ["Learn and do homework", "Write and everyday tasks", "Write code", "Build an app or tool", "Keep everything on my own device"]],
    ["What's your budget?", ["Free", "About $20 a month", "Pay only for what I use"]],
    ["How private is your data?", ["Normal", "Sensitive: it must not leave my computer"]]];
  const a = [null, null, null];
  el.innerHTML = `<div class="w glass"><h3>Find a starting point</h3>${Q.map((q, i) => `<div class="pq"><h4>${q[0]}</h4><div class="row">${q[1].map((o, j) => `<button class="chip" data-q="${i}" data-o="${j}" aria-pressed="false">${o}</button>`).join("")}</div></div>`).join("")}<div class="mdetail" id="${id}-r" aria-live="polite"><p class="tiny" style="margin:0">Pick one answer for each question.</p></div></div>`;
  const rec = () => {
    if (a.some(x => x === null)) return;
    const [g, b, p] = a; let h, t;
    if (p === 1 || g === 4) { h = "Run an open-weight model locally"; t = "Download an open model (for example DeepSeek's smaller distilled models or Google's Gemma) and run it on your own computer, so nothing leaves your device. Smaller models run on ordinary laptops but are less capable than the biggest cloud models."; }
    else if (g === 3 || b === 2) { h = "Use an API and start small"; t = "Pay per token and start with a small, cheap model, then upgrade only the steps that need more power. See the cost calculator on the Costs page, and the build-your-own-agent steps below."; }
    else if (g === 2) { h = b === 0 ? "Try free tiers, then a coding plan" : "A plan that includes coding tools"; t = "The $20 plans from Anthropic and OpenAI both include coding tools (Claude Code and Codex), and Google offers its own. Try the same bug or feature in two and compare."; }
    else { h = b === 0 ? "Any major free tier" : "A $20 plan from any major company"; t = "Claude, ChatGPT and Gemini all handle learning and writing well. Ask the same real question in two of them, check their sources, and keep the one whose answers you can verify most easily."; }
    $("#" + id + "-r").innerHTML = `<h4>${esc(h)}</h4><p style="margin:0">${esc(t)}</p>`;
  };
  $$("[data-q]", el).forEach(b => b.onclick = () => { const q = +b.dataset.q; a[q] = +b.dataset.o; $$(`[data-q="${q}"]`, el).forEach(x => x.setAttribute("aria-pressed", x === b)); rec(); });
};

W.agentcode = (el) => {
  const id = uid("ac");
  el.innerHTML = `<div class="w glass"><h3>The core of every agent</h3><div class="sub">This loop is all an agent is. Real frameworks add safety checks, memory and error handling.</div>
    <div class="row"><button class="btn sm" id="${id}-c">Copy code</button><span class="tiny" id="${id}-m" aria-live="polite"></span></div>
    <pre class="code"><code>${esc(window.AGENT_CODE)}</code></pre>
    <p class="tiny">A sketch, not a specific company's API. The live agent demo in the Lab runs exactly this kind of loop.</p></div>`;
  $("#" + id + "-c").onclick = async () => { try { await navigator.clipboard.writeText(window.AGENT_CODE); $("#" + id + "-m").textContent = "Copied."; } catch (e) { $("#" + id + "-m").textContent = "Copy isn't allowed here. Select the code and copy it."; } };
};

if (window.LATENT_LABS) window.LATENT_LABS({ W, $, $$, esc, uid, onClean });
if (window.LATENT_PLAY) window.LATENT_PLAY({ W, $, $$, esc, uid, onClean, store, H: window.LATENT_H });

function gloss() {
  const q = $("#gl-q"), list = $("#gl-list");
  const draw = () => { const v = q.value.trim().toLowerCase(); const items = window.GLOSSARY.filter(([t, d]) => !v || (t + " " + d).toLowerCase().includes(v));
    list.innerHTML = items.length ? items.map(([t, d]) => `<div><h4>${esc(t)}</h4><p>${esc(d)}</p></div>`).join("") : `<p class="tiny">No terms match. Try a shorter word.</p>`; };
  q.oninput = draw; draw();
}

tutor();
render();
}
