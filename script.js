{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Project, watch, food and music lists ---------- */

const ART = {
  mend: `<g class="run" stroke="#5f82ff" stroke-width="2.5" fill="none"><path d="M60 40C130 40 150 80 220 80M60 80h160M60 120c70 0 90-40 160-40"/></g><g fill="#8fb0ff"><rect class="pop" x="34" y="26" width="32" height="28" rx="4"/><rect class="pop" x="34" y="66" width="32" height="28" rx="4"/><rect class="pop" x="34" y="106" width="32" height="28" rx="4"/></g><g class="pop"><rect x="220" y="44" width="54" height="72" rx="6" fill="#a78bfa"/><path d="m240 68 18 12-18 12z" fill="#120b31"/></g>`,
  cloak: `<g class="swing"><path d="M160 50v-8a10 10 0 1 1 10 10M160 50 78 98h164z" fill="none" stroke="#8fb0ff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M106 98h108v62H106z" fill="#1f4be0"/><path d="M160 98v62" stroke="#a78bfa" stroke-width="4"/></g>`,
  waddle: `<path d="m52 118 52-66 62 40 58-54 46 70M104 52l120-14M52 118l114-26 104 16" fill="none" stroke="#4632a0" stroke-width="4"/><path class="run" d="m52 118 52-66 62 40 104 16" fill="none" stroke="#8fb0ff" stroke-width="6" stroke-linejoin="round"/><g fill="#a78bfa"><circle class="pop" cx="52" cy="118" r="12"/><circle class="pop" cx="104" cy="52" r="12"/><circle class="pop" cx="166" cy="92" r="12"/><circle class="pop" cx="224" cy="38" r="12"/><circle class="pop" cx="270" cy="108" r="12"/></g>`,
  dale: `<g stroke="#1c1545" stroke-width="3"><path class="pop" d="M100 104v18c0 22 120 22 120 0v-18z" fill="#4632a0"/><path class="pop" d="M100 72v18c0 22 120 22 120 0V72z" fill="#6a55d6"/><path class="pop" d="M100 40v18c0 22 120 22 120 0V40z" fill="#8fb0ff"/></g><ellipse cx="160" cy="40" rx="60" ry="15" fill="#dfe6ff"/>`,
  quack: `<g class="spin"><circle cx="160" cy="80" r="56" fill="#120b31"/><circle cx="160" cy="80" r="42" fill="none" stroke="#4632a0" stroke-width="3" stroke-dasharray="180 84"/><circle cx="160" cy="80" r="31" fill="none" stroke="#4632a0" stroke-width="3" stroke-dasharray="120 75"/><circle cx="160" cy="80" r="19" fill="#a78bfa"/><path d="M160 61a19 19 0 0 1 19 19h-19z" fill="#8fb0ff"/><circle cx="160" cy="80" r="4" fill="#120b31"/></g><path d="m250 30-20 60-28 14" fill="none" stroke="#8fb0ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  football: `<path d="M30 24h260v112H30zM95 24v112M160 24v112M225 24v112" fill="none" stroke="#4632a0" stroke-width="3"/><path class="run" d="M60 112c40 0 50-60 96-60s60 30 104 6" fill="none" stroke="#8fb0ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 9"/><g class="pop"><path d="M40 112c8-16 36-16 44 0-8 16-36 16-44 0z" fill="#a78bfa"/><path d="M54 112h16" stroke="#120b31" stroke-width="3"/></g><path d="m250 44 24 24m0-24-24 24" stroke="#dfe6ff" stroke-width="6" stroke-linecap="round"/>`,
  asm: `<g font-family="ui-monospace,Menlo,monospace" font-size="17" font-weight="700" fill="#8fb0ff"><text class="pop" x="70" y="40">LDR R1, R0, #0</text><text class="pop" x="70" y="68" fill="#a78bfa">ADD R2, R2, R1</text><text class="pop" x="70" y="96">BRp  LOOP</text><text class="pop" x="70" y="124" fill="#a78bfa">HALT</text></g><path d="M50 26v104" stroke="#4632a0" stroke-width="4"/>`,
  chip: `<g class="run" stroke="#6a55d6" stroke-width="5"><path d="M60 56h50M60 80h50M60 104h50M210 56h50M210 80h50M210 104h50M136 6v26M160 6v26M184 6v26M136 128v26M160 128v26M184 128v26"/></g><rect x="110" y="30" width="100" height="100" rx="8" fill="#1f4be0"/><rect class="pop" x="134" y="54" width="52" height="52" rx="5" fill="#a78bfa"/>`,
  alu: `<g class="run" stroke="#8fb0ff" stroke-width="5" fill="none"><path d="M40 48h80M40 112h80M206 80h74"/></g><path class="pop" d="M118 22v42l18 16-18 16v42l90-34V56z" fill="#6a55d6"/><g fill="#dfe6ff"><circle cx="40" cy="48" r="8"/><circle cx="40" cy="112" r="8"/><circle cx="280" cy="80" r="8"/></g>`,
  ranks: `<rect class="grow" x="40" y="34" width="240" height="18" rx="3" fill="#8fb0ff"/><g fill="#6a55d6"><rect class="grow" x="40" y="62" width="196" height="18" rx="3"/><rect class="grow" x="40" y="90" width="158" height="18" rx="3"/><rect class="grow" x="40" y="118" width="112" height="18" rx="3"/></g>`,
  flow: `<path d="M34 130h252" stroke="#5b4bb8" stroke-width="2"/><g fill="#4632a0"><rect class="rise" x="52" y="86" width="26" height="44"/><rect class="rise" x="106" y="62" width="26" height="68"/><rect class="rise" x="160" y="76" width="26" height="54"/><rect class="rise" x="214" y="44" width="26" height="86"/></g><path class="run" d="m65 76 54-28 54 18 54-38" fill="none" stroke="#8fb0ff" stroke-width="4"/><g fill="#e9eeff"><circle class="pop" cx="65" cy="76" r="6"/><circle class="pop" cx="119" cy="48" r="6"/><circle class="pop" cx="173" cy="66" r="6"/><circle class="pop" cx="227" cy="28" r="6"/></g>`,
  quiz: `<g class="dribble"><circle cx="160" cy="80" r="50" fill="#6a55d6"/><path d="M110 80h100M160 30v100M124 45c24 22 24 48 0 70M196 45c-24 22-24 48 0 70" fill="none" stroke="#1c1545" stroke-width="4"/></g>`,
};

function drawProjects(f) {
  $("cards").innerHTML = PROJECTS.filter(p => f === "all" || p.type === f).map(p => `
    <article class="card" data-type="${esc(p.type)}">
      <svg viewBox="0 0 320 160" aria-hidden="true">${ART[p.art] || ""}</svg>
      <div><h3>${esc(p.name)}</h3><p class="meta">${p.type === "class" ? "Class" : "Personal"} project. ${esc(p.date)}</p>
      <p>${esc(p.text)}</p><ul>${p.stack.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
      ${p.link ? `<a href="${esc(p.link)}">View ${esc(p.name)} on GitHub</a>` : ""}</div>
    </article>`).join("");
}
drawProjects("all");
document.querySelector(".filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  for (const x of e.currentTarget.children) x.setAttribute("aria-pressed", x === b);
  drawProjects(b.dataset.f);
});

const COVER = {
  thrones: `<rect width="100" height="150" fill="#101c46"/><path d="M0 108 22 78l14 16 20-34 18 28 12-12 14 20v46H0z" fill="#223a8c"/><path d="M0 128 30 104l24 18 22-14 24 16v26H0z" fill="#e9eeff"/><circle cx="72" cy="32" r="11" fill="#8fb0ff"/>`,
  naruto: `<rect width="100" height="150" fill="#2447c9"/><path d="M36 58c-8-10 8-16 0-28M52 58c-8-10 8-16 0-28M68 58c-8-10 8-16 0-28" fill="none" stroke="#8fb0ff" stroke-width="4" stroke-linecap="round"/><path d="M14 74h72c0 24-12 38-24 42v8H38v-8c-12-4-24-18-24-42z" fill="#e9eeff"/><path d="M18 88h64" stroke="#3a268f" stroke-width="5"/><path d="m58 72 30-28M66 73l28-22" stroke="#a78bfa" stroke-width="4" stroke-linecap="round"/>`,
  elite: `<rect width="100" height="150" fill="#3a268f"/><g fill="#a78bfa"><path d="M0 0h25v25H0zM50 0h25v25H50zM25 25h25v25H25zM75 25h25v25H75zM0 50h25v25H0zM50 50h25v25H50zM25 75h25v25H25zM75 75h25v25H75zM0 100h25v25H0zM50 100h25v25H50zM25 125h25v25H25zM75 125h25v25H75z" opacity=".35"/></g><circle cx="50" cy="62" r="13" fill="#e9eeff"/><path d="M42 76h16l6 34H36zM30 110h40v10H30z" fill="#e9eeff"/>`,
  infinity: `<rect width="100" height="150" fill="#120b31"/><path d="M50 75c-10-16-34-16-34 0s24 16 34 0 34-16 34 0-24 16-34 0z" fill="none" stroke="#a78bfa" stroke-width="6"/><g fill="#8fb0ff"><path d="M20 24h4v4h-4zM74 18h5v5h-5zM50 36h3v3h-3zM84 48h3v3h-3zM14 112h4v4h-4zM60 122h5v5h-5zM82 106h4v4h-4zM36 134h3v3h-3z"/></g>`,
};
// If a page blocks outside players (Claude's preview does), show the drawing and the link instead.
document.addEventListener("securitypolicyviolation", e => {
  if (!/frame|child|default/.test(e.effectiveDirective)) return;
  document.querySelectorAll("iframe").forEach(f => { if (e.blockedURI && f.src.startsWith(e.blockedURI.split("/").slice(0, 3).join("/"))) f.remove(); });
});
$("shelf").innerHTML = WATCH.map(w => `<article class="pick"><div class="screen ${esc(w.look)}"><svg viewBox="0 0 100 150" aria-hidden="true">${COVER[w.look] || ""}</svg>
  <iframe src="https://www.youtube-nocookie.com/embed/${esc(w.trailer)}" title="${esc(w.title)} official trailer" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
  <p class="meta">${esc(w.kind)}</p><h2>${esc(w.title)}</h2><p>${esc(w.text)}</p>
  <a href="https://www.youtube.com/watch?v=${esc(w.trailer)}">Watch the trailer on YouTube</a></article>`).join("");
$("tickets").innerHTML = FOOD.map(f => `<article class="ticket"><h3>${esc(f.place)}</h3><p class="order">${esc(f.order)}</p><p>${esc(f.why)}</p></article>`).join("");
$("lists").innerHTML = MUSIC.map((m, n) => `<article class="list"><div class="eq" aria-hidden="true">${Array.from({ length: 18 }, (_, i) =>
  `<i style="height:${30 + 65 * Math.abs(Math.sin(i * 1.7 + n * 2))}%;animation-delay:-${(i * 0.37 % 1.8).toFixed(2)}s"></i>`).join("")}</div>
  <h3>${esc(m.genre)}</h3><p class="meta">${esc(m.artists)}</p><p>${esc(m.text)}</p>
  <div class="actions"><button class="btn" type="button" data-play="${esc(m.id)}" data-name="${esc(m.genre)}">Play it here</button>
  <a class="btn ghost" href="https://open.spotify.com/playlist/${esc(m.id)}">Open in Spotify</a></div></article>`).join("");
$("lists").addEventListener("click", e => {
  const b = e.target.closest("[data-play]"); if (!b) return;
  const f = document.createElement("iframe");
  f.src = `https://open.spotify.com/embed/playlist/${b.dataset.play}?theme=0`;
  f.title = `${b.dataset.name} playlist on Spotify`;
  f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  b.closest(".list").append(f); b.remove();
});

/* ---------- Links to other pages open in a new tab ---------- */

document.addEventListener("click", e => {
  const a = e.target.closest?.("a[href]");
  if (!a || /^(#|mailto:)/.test(a.getAttribute("href"))) return;
  a.target = "_blank"; a.rel = "noopener";
}, true);

/* ---------- Professional and Personal tabs ---------- */

function route() {
  const id = location.hash.slice(1) || "professional";
  const el = $(id); if (!el || id === "main") return;
  const view = el.closest(".view"); if (!view) return;
  const changed = document.body.dataset.view !== view.id;
  document.body.dataset.view = view.id;
  document.querySelectorAll(".view").forEach(v => v.hidden = v !== view);
  document.querySelectorAll("[data-tab]").forEach(t =>
    t.dataset.tab === view.id ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current"));
  if (el === view) scrollTo({ top: 0, behavior: "instant" });
  else if (changed) el.scrollIntoView({ behavior: "instant" });
}
addEventListener("hashchange", route);
route();

/* ---------- Hero: an A* search that finds its way to the photo ---------- */

const hero = $("hero"), cv = $("grid"), ctx = cv.getContext("2d");
let frame = 0;

function search(startAt, tries = 0) {
  cancelAnimationFrame(frame);
  const box = hero.getBoundingClientRect(); if (!box.width) return;
  const W = box.width, H = box.height, S = W <= 860 ? 20 : 36, dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = Math.ceil(W / S), rows = Math.ceil(H / S), N = cols * rows;
  const cells = el => { const r = el.getBoundingClientRect(); return [
    Math.floor((r.left - box.left) / S), Math.floor((r.top - box.top) / S),
    Math.floor((r.right - box.left) / S), Math.floor((r.bottom - box.top) / S)]; };
  const text = cells($("heroText")), pic = cells($("portrait"));
  const inside = (c, r, b) => c >= b[0] && c <= b[2] && r >= b[1] && r <= b[3];
  const wall = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const c = i % cols, r = i / cols | 0;
    // The path has to go around the words. On phones one column stays open.
    wall[i] = inside(c, r, text) && c > 0 ? 2 : inside(c, r, pic) ? 3 : Math.random() < .2 - tries * .02 ? 1 : 0;
  }
  const wide = pic[0] > text[2];
  const goal = wide ? Math.round((pic[1] + pic[3]) / 2) * cols + Math.max(0, pic[0] - 1)
                    : Math.max(0, pic[1] - 1) * cols + Math.round((pic[0] + pic[2]) / 2);
  // Keep the lane beside (or above) the photo open so there is always a way in.
  for (let i = 0; i < N; i++) if (wall[i] === 2 && (wide ? i % cols === goal % cols : (i / cols | 0) === (goal / cols | 0))) wall[i] = 0;
  let start = startAt ? Math.floor(startAt[1] / S) * cols + Math.floor(startAt[0] / S)
    : wide ? (Math.random() < .5 ? 1 : rows - 3) * cols + 1 : 0;
  if (wall[start] > 1) start = 0;
  for (const p of [start, goal]) for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) {
    const c = p % cols + x, r = (p / cols | 0) + y;
    if (c >= 0 && r >= 0 && c < cols && r < rows && wall[r * cols + c] === 1) wall[r * cols + c] = 0;
  }
  const h = i => Math.abs(i % cols - goal % cols) + Math.abs((i / cols | 0) - (goal / cols | 0));
  const g = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), done = new Uint8Array(N), order = [];
  const open = [start]; g[start] = 0;
  while (open.length) {
    let b = 0; for (let k = 1; k < open.length; k++) if (g[open[k]] + h(open[k]) < g[open[b]] + h(open[b])) b = k;
    const i = open.splice(b, 1)[0]; if (done[i]) continue;
    done[i] = 1; order.push(i); if (i === goal) break;
    const c = i % cols;
    for (const [j, ok] of [[i + 1, c < cols - 1], [i - 1, c > 0], [i + cols, i + cols < N], [i - cols, i >= cols]])
      if (ok && !wall[j] && !done[j] && g[i] + 1 < g[j]) { g[j] = g[i] + 1; from[j] = i; open.push(j); }
  }
  if (!done[goal] && tries < 10) return search(startAt, tries + 1); // the walls closed it off, so deal new ones
  const path = []; if (done[goal]) for (let i = goal; i >= 0; i = from[i]) path.unshift(i);

  const at = i => [i % cols * S, (i / cols | 0) * S];
  function paint(seen, steps) {
    ctx.fillStyle = "#05070f"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#0f1836"; ctx.lineWidth = 1; ctx.beginPath();
    for (let c = 0; c <= cols; c++) { ctx.moveTo(c * S + .5, 0); ctx.lineTo(c * S + .5, H); }
    for (let r = 0; r <= rows; r++) { ctx.moveTo(0, r * S + .5); ctx.lineTo(W, r * S + .5); }
    ctx.stroke();
    ctx.fillStyle = "#131d42";
    for (let i = 0; i < N; i++) if (wall[i] === 1) { const [x, y] = at(i); ctx.fillRect(x + 1, y + 1, S - 1, S - 1); }
    for (let k = 0; k < seen; k++) {
      const [x, y] = at(order[k]);
      ctx.fillStyle = seen < order.length && seen - k < 14 ? "#2c55d8" : "#0c225f";
      ctx.fillRect(x + 1, y + 1, S - 1, S - 1);
    }
    if (steps > 1) {
      ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = S > 30 ? 5 : 3; ctx.lineJoin = ctx.lineCap = "round"; ctx.beginPath();
      path.slice(0, steps).forEach((i, k) => { const [x, y] = at(i); ctx[k ? "lineTo" : "moveTo"](x + S / 2, y + S / 2); });
      if (steps >= path.length) { const [x, y] = at(goal); wide ? ctx.lineTo(x + S * 1.6, y + S / 2) : ctx.lineTo(x + S / 2, y + S * 1.6); }
      ctx.stroke();
    }
    const [x, y] = at(start); ctx.fillStyle = "#e9eeff"; ctx.beginPath(); ctx.arc(x + S / 2, y + S / 2, S * .22, 0, 7); ctx.fill();
  }
  if (calm) return paint(order.length, path.length);
  const t0 = performance.now(), find = 2600, draw = 900;
  (function tick(t) {
    const e = Math.max(0, t - t0);
    paint(Math.min(order.length, Math.ceil(order.length * e / find)), Math.round(path.length * Math.min(1, Math.max(0, e - find) / draw)));
    if (e < find + draw) frame = requestAnimationFrame(tick);
  })(t0);
}
cv.addEventListener("click", e => { const b = hero.getBoundingClientRect(); search([e.clientX - b.left, e.clientY - b.top]); });
$("rerun").addEventListener("click", () => search());
let lastW = 0;
const heroSize = new ResizeObserver(() => { const w = hero.clientWidth; if (w && w !== lastW) { lastW = w; search(); } });
heroSize.observe(hero);

/* ---------- One dot in 2,174 ---------- */

const nv = $("needle");
function drawNeedle(mx = -999, my = -999) {
  const w = nv.clientWidth, h = nv.clientHeight; if (!w) return;
  const d = Math.min(devicePixelRatio || 1, 2), n = nv.getContext("2d"), total = 2174, cols = 57, rows = Math.ceil(total / cols);
  nv.width = w * d; nv.height = h * d; n.scale(d, d);
  const sx = (w - 24) / (cols - 1), sy = (h - 24) / (rows - 1), lit = 24 * cols + 39;
  for (let i = 0; i < total; i++) {
    const x = 12 + i % cols * sx, y = 12 + (i / cols | 0) * sy, near = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 70);
    if (i === lit) { n.fillStyle = "#4a36a0"; n.beginPath(); n.arc(x, y, 11 + near * 9, 0, 7); n.fill(); }
    n.fillStyle = i === lit ? "#e4d9ff" : near ? "#5f82ff" : "#2a3b7d";
    n.beginPath(); n.arc(x, y, i === lit ? 5 : Math.min(sx, sy) * (.2 + near * .25), 0, 7); n.fill();
  }
}
const needleSize = new ResizeObserver(() => drawNeedle());
needleSize.observe(nv);

/* ---------- Hover movement, for mouse users who haven't asked for less motion ---------- */

if (!calm && matchMedia("(hover: hover)").matches) {
  nv.addEventListener("pointermove", e => drawNeedle(e.offsetX, e.offsetY));
  nv.addEventListener("pointerleave", () => drawNeedle());

  // Cards lean toward the pointer.
  const LEAN = ".card,.list,.ticket,.portrait,.sheet";
  document.addEventListener("pointermove", e => {
    const el = e.target.closest?.(LEAN); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 9 + "deg");
    el.style.setProperty("--rx", ((e.clientY - r.top) / r.height - .5) * -9 + "deg");
  });
  document.addEventListener("pointerout", e => {
    const el = e.target.closest?.(LEAN); if (!el || el.contains(e.relatedTarget)) return;
    el.style.removeProperty("--rx"); el.style.removeProperty("--ry");
  });

  // Hero squares light up behind the pointer and fade.
  let last = "";
  hero.addEventListener("pointermove", e => {
    const b = hero.getBoundingClientRect(), S = b.width <= 860 ? 20 : 36;
    const c = Math.floor((e.clientX - b.left) / S), r = Math.floor((e.clientY - b.top) / S);
    if (last === c + "," + r) return; last = c + "," + r;
    const t = document.createElement("i");
    t.className = "glow"; t.style.cssText = `left:${c * S + 1}px;top:${r * S + 1}px;width:${S - 1}px;height:${S - 1}px`;
    t.addEventListener("animationend", () => t.remove());
    cv.after(t);
  });
}

/* ---------- Study video: plays only while it's on screen ---------- */

const clip = $("work");
if (!calm) {
  const seen = new IntersectionObserver(([x]) => { x.isIntersecting ? clip.play().catch(() => {}) : clip.pause(); }, { threshold: .4 });
  seen.observe(clip);
}

/* ---------- Coffee chat ---------- */

const ET = "America/New_York", live = !!SITE.bookingUrl;
let slots = [], day = "", slot = "";
const fmt = (iso, o, tz = ET) => new Intl.DateTimeFormat("en-US", { timeZone: tz, ...o }).format(new Date(iso));
const dayKey = iso => fmt(iso, { year: "numeric", month: "2-digit", day: "2-digit" });
const clock = { hour: "numeric", minute: "2-digit" };
const longWhen = iso => fmt(iso, { weekday: "long", month: "long", day: "numeric", ...clock }) + " Eastern";

// Used until calendar booking is switched on: my usual hours, starting 24 hours from now.
function usualHours() {
  const out = [], now = Date.now(), hour = Math.ceil(now / 36e5) * 36e5;
  for (let t = hour; t < now + 15 * 864e5; t += 36e5) {
    if (t < now + 864e5) continue;
    const h = +fmt(t, { hour: "numeric", hourCycle: "h23" }), weekend = /Sat|Sun/.test(fmt(t, { weekday: "short" }));
    if (weekend ? h >= 13 && h < 17 : h >= 15 && h < 18) out.push(new Date(t).toISOString());
  }
  return out;
}

function drawSlots() {
  const days = [...new Set(slots.map(dayKey))];
  if (!days.includes(day)) day = days[0] || "";
  $("days").innerHTML = days.map(k => { const s = slots.find(x => dayKey(x) === k);
    return `<button type="button" data-day="${k}" aria-pressed="${k === day}">${fmt(s, { weekday: "short" })}<small>${fmt(s, { month: "short", day: "numeric" })}</small></button>`; }).join("");
  const here = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const today = slots.filter(s => dayKey(s) === day);
  if (!today.includes(slot)) slot = "";
  const away = today.length && fmt(today[0], { dateStyle: "short", timeStyle: "short" }) !== fmt(today[0], { dateStyle: "short", timeStyle: "short" }, here);
  $("tz").textContent = away ? "(Eastern, with your time beside it)" : "(Eastern)";
  $("times").innerHTML = today.map(s => `<button type="button" data-slot="${esc(s)}" aria-pressed="${s === slot}">${fmt(s, clock)}${away ? ` (${fmt(s, { weekday: "short", ...clock }, here)})` : ""}</button>`).join("");
}
$("days").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { day = b.dataset.day; drawSlots(); $("days").querySelector("[aria-pressed=true]")?.focus(); } });
$("times").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { slot = b.dataset.slot; drawSlots(); $("times").querySelector("[aria-pressed=true]")?.focus(); } });

async function loadSlots() {
  if (!live) {
    slots = usualHours();
    $("slotNote").textContent = "These are my usual hours. I'll confirm by email that the time is free.";
  } else try {
    const r = await (await fetch(SITE.bookingUrl + "?action=slots")).json();
    if (!r.ok) throw 0;
    slots = r.slots;
    $("slotNote").textContent = slots.length ? "These times are open on my calendar right now." : "My calendar is full for the next three weeks. Email me and we'll find a time.";
  } catch {
    slots = [];
    $("slotNote").textContent = `I couldn't load my calendar. Email me at ${SITE.email} and we'll find a time.`;
  }
  $("send").disabled = !slots.length;
  drawSlots();
}
loadSlots();

function say(msg, bad) { $("result").textContent = msg; $("result").classList.toggle("bad", !!bad); }

$("chatForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, v = { name: f.name.value, email: f.email.value, topic: f.topic.value };
  const el = { name: $("cName"), email: $("cEmail"), topic: $("cTopic") };
  v.name = el.name.value.trim(); v.email = el.email.value.trim(); v.topic = el.topic.value.trim();
  const bad = Object.keys(el).filter(k => !v[k] || !el[k].validity.valid);
  for (const k in el) el[k].setAttribute("aria-invalid", bad.includes(k));
  if (!slot) return say("Pick a time first.", true);
  if (bad.length) { el[bad[0]].focus(); return say(bad[0] === "email" ? "Enter a full email address so I can reply." : bad[0] === "name" ? "Add your name." : "Tell me what you'd like to talk about.", true); }

  if (!live) {
    const subject = `Coffee chat request: ${longWhen(slot)}`;
    const body = `Hi Ayomide,\n\nI'd like to chat on ${longWhen(slot)}.\n\n${v.topic}\n\n${v.name}\n${v.email}`;
    say("");
    const a = document.createElement("a");
    a.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    a.textContent = "Open the email";
    $("result").append("Your request is written. ", a, ` and press send, or write to ${SITE.email}.`);
    return;
  }
  $("send").disabled = true; say("Sending your request.");
  try {
    // Sent as plain text because Apps Script doesn't answer the browser's preflight check for JSON.
    const r = await (await fetch(SITE.bookingUrl, { method: "POST", body: JSON.stringify({ ...v, slot, website: $("cSite").value }) })).json();
    if (r.ok) { const when = longWhen(slot); f.reset(); slot = ""; await loadSlots(); say(`Request sent for ${when}. If it works for me, you'll get a calendar invite with the Meet link.`); }
    else { if (r.error === "taken") await loadSlots(); say(r.message || "That didn't go through. Try again.", true); }
  } catch { say(`I couldn't confirm that your request went through. Email me at ${SITE.email} to be safe.`, true); }
  $("send").disabled = !slots.length;
});
}
