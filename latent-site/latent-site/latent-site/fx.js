/* Latent — visual effects layer. Everything here is decoration: the site works without it,
   and all motion is skipped when the viewer prefers reduced motion. */
{
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add("fx");
if (reduce) document.documentElement.classList.add("calm");

/* cursor glow that trails the pointer */
if (fine && !reduce) {
  const g = document.createElement("div"); g.className = "cursor-glow"; g.setAttribute("aria-hidden", "true"); document.body.appendChild(g);
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  const loop = () => { x += (tx - x) * .12; y += (ty - y) * .12; g.style.transform = `translate(${x - 300}px, ${y - 300}px)`; requestAnimationFrame(loop); }; loop();
}

/* spotlight + tilt on cards */
const SPOT = ".glass, .portal, .sector, .pill-card, .teasers a, .debate, .tl article, .pillar, .mstat, .qcard, .side";
function spot(root) {
  $$(SPOT, root).forEach(el => {
    if (el.dataset.spot) return; el.dataset.spot = 1; el.classList.add("spot");
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px"); }, { passive: true });
  });
  if (!fine || reduce) return;
  $$(".portal, .teasers a, .pillar, .mstat", root).forEach(el => {
    if (el.dataset.tilt) return; el.dataset.tilt = 1;
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-6px)`; });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* scroll reveal with stagger */
const RV = ".sec, .portal, .sector, .teasers a, .debate, .tl article, .pillar, .mstat, .pill-card, .band > .wrap > h2, .band > h2, .labgrid > div, .gl > div";
let io = null;
function reveal(root) {
  if (reduce || !("IntersectionObserver" in window)) return;
  if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .06 });
  const groups = new Map();
  $$(RV, root).forEach(el => {
    if (el.dataset.rv) return; el.dataset.rv = 1;
    const p = el.parentElement, n = groups.get(p) || 0; groups.set(p, n + 1);
    el.style.setProperty("--d", Math.min(n, 8) * 70 + "ms"); el.classList.add("rv");
    const r = el.getBoundingClientRect(); if (r.top < innerHeight * .92) requestAnimationFrame(() => el.classList.add("in")); else io.observe(el);
  });
}

/* headline decode: letters resolve from random glyphs */
const GLY = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/\\[]{}=+*#%&";
function decode(root) {
  if (reduce) return;
  $$(".hero h1, .lvhero h1, .mhero h1", root).forEach(h => {
    const final = h.textContent; if (!final.trim() || h.dataset.dec) return; h.dataset.dec = 1;
    h.setAttribute("aria-label", final);
    const chars = [...final], start = performance.now(), dur = Math.min(1100, 380 + chars.length * 14);
    const tick = t => {
      const k = Math.min(1, (t - start) / dur);
      h.textContent = chars.map((c, i) => c === " " ? " " : (i / chars.length < k * 1.15 - .15 ? c : GLY[(Math.random() * GLY.length) | 0])).join("");
      if (k < 1) requestAnimationFrame(tick); else h.textContent = final;
    };
    requestAnimationFrame(tick);
  });
}

/* animated counters */
function counters(root) {
  $$(".count", root).forEach(el => {
    const to = +el.dataset.to, suf = el.dataset.suf || "";
    if (reduce) { el.textContent = to + suf; return; }
    const run = () => { const s = performance.now(); const f = t => { const k = Math.min(1, (t - s) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(); o.disconnect(); } }), { threshold: .4 }); o.observe(el);
  });
}

/* typed line in the home hero */
let typerT = 0;
function typer() {
  clearTimeout(typerT);
  const el = document.getElementById("typer"); if (!el) return;
  const words = ["learns from examples", "predicts the next word", "runs on electricity", "is made of rocks", "uses tools", "changes jobs", "gets things wrong", "is built"];
  if (reduce) { el.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  const step = () => {
    const word = words[w]; i += del ? -1 : 1; el.textContent = word.slice(0, i);
    let d = del ? 28 : 55;
    if (!del && i === word.length) { del = true; d = 1500; } else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 300; }
    if (document.getElementById("typer") === el) typerT = setTimeout(step, d);
  }; step();
}

/* constellation canvas for the mission hero */
let mraf = 0;
function constellation() {
  cancelAnimationFrame(mraf);
  const cv = document.getElementById("mnet"); if (!cv) return;
  const c = cv.getContext("2d"); let W = 0, H = 0, pts = [], mx = -999, my = -999;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(130, W * H / 9000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, h: Math.random() < .2 })); };
  size(); const ro = new ResizeObserver(size); ro.observe(cv);
  cv.parentElement.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  cv.parentElement.addEventListener("pointerleave", () => { mx = my = -999; });
  const draw = () => {
    c.clearRect(0, 0, W, H);
    for (const p of pts) { if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy; if (d2 < 14000 && !reduce) { p.x += dx * .012; p.y += dy * .012; } }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 120) { c.strokeStyle = `rgba(195,139,255,${(1 - d / 120) * .35})`; c.lineWidth = 1; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
    }
    for (const p of pts) { c.fillStyle = p.h ? "#36E2D4" : "rgba(234,240,250,.8)"; c.beginPath(); c.arc(p.x, p.y, p.h ? 2.4 : 1.6, 0, 7); c.fill(); }
    if (!reduce && document.getElementById("mnet") === cv) mraf = requestAnimationFrame(draw); else ro.disconnect();
  }; draw();
}

/* route transition */
const wipe = document.createElement("div"); wipe.className = "wipe"; wipe.setAttribute("aria-hidden", "true"); document.body.appendChild(wipe);
function transition() { if (reduce) return; wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go"); }

/* orbit dots on level rings */
function orbits(root) {
  $$(".rings", root).forEach(svg => {
    if (svg.dataset.orb) return; svg.dataset.orb = 1;
    const ns = "http://www.w3.org/2000/svg";
    [[102, 22], [144, 34], [186, 48]].forEach(([r, s], i) => {
      const g = document.createElementNS(ns, "g"); g.setAttribute("class", "orb"); g.style.animationDuration = s + "s"; if (i % 2) g.style.animationDirection = "reverse";
      const dot = document.createElementNS(ns, "circle"); dot.setAttribute("cx", 200 + r); dot.setAttribute("cy", 200); dot.setAttribute("r", 4 - i * .6); dot.setAttribute("fill", "var(--lv)");
      g.appendChild(dot); svg.appendChild(g);
    });
  });
}

function apply(root, first) {
  spot(root); reveal(root); decode(root); counters(root); orbits(root); typer(); constellation();
  if (!first) transition();
}
document.addEventListener("routed", () => apply(document.getElementById("app")));
apply(document, true);
/* widgets that re-render their insides get spotlights too */
let mo = 0;
new MutationObserver(() => { if (mo) return; mo = requestAnimationFrame(() => { mo = 0; spot(document.getElementById("app")); }); }).observe(document.getElementById("app"), { childList: true, subtree: true });
}
