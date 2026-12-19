{
"use strict";
/* Extra polish: intro, scroll progress, marquee, live stage, numbers, hall of fame, reveal on scroll. */
const V = window.VILLA; if (!V) throw new Error("VILLA missing");
const $ = (id) => document.getElementById(id);
const L = {
  ar: { lsH: "لايف من الفلة الحين", lsP: "شاهد البث هنا بدون ما تطلع من الموقع", lsMore: "لايف بعد", watchKick: "افتحه على كيك", viewers: "يشاهدون",
    stH: "الفلة بالأرقام", stP: "من كيك مباشرة", st: ["متابع على كيك", "كليب من بثوثهم", "مشاهدة للكليبات", "أول قناة انفتحت"],
    hofH: "قاعة الشهرة", hofP: "أقوى كليب عند كل واحد فيهم", views: "مشاهدة", live: "لايف" },
  en: { lsH: "Live from the Villa now", lsP: "Watch the stream right here", lsMore: "Also live", watchKick: "Open on Kick", viewers: "watching",
    stH: "The Villa in numbers", stP: "Straight from Kick", st: ["followers on Kick", "clips from their streams", "clip views", "first channel opened"],
    hofH: "Hall of fame", hofP: "Each member's most watched clip", views: "views", live: "LIVE" },
};
const t = (k) => L[V.lang()][k];
const S = V.S;

/* lighter effects on weak phones or data saver */
(() => { const n = navigator, c = n.connection || {};
  if (c.saveData || (n.deviceMemory && n.deviceMemory <= 3) || (n.hardwareConcurrency && n.hardwareConcurrency <= 3)) document.documentElement.classList.add("lite"); })();

/* bottom bar on phones */
const BN = { ar: [["top", "الرئيسية"], ["members", "الأعضاء"], ["daily", "التحدي"], ["clips", "الكليبات"], ["fun", "العب"]],
  en: [["top", "Home"], ["members", "Members"], ["daily", "Daily"], ["clips", "Clips"], ["fun", "Play"]] };
const BI = { top: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', members: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>',
  daily: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', clips: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
  fun: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="16" cy="11.5" r="1"/><circle cx="18" cy="13.8" r="1"/>' };
function bnav() { const n = $("bnav"); if (!n) return;
  n.innerHTML = BN[V.lang()].map(([id, l]) => `<a href="#${id}" data-bn="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${BI[id]}</svg><span>${l}</span></a>`).join(""); bnSpy(); }
function bnSpy() { const n = $("bnav"); if (!n || document.getElementById("home").hidden) return; let cur = "top";
  for (const [id] of BN.ar) { const el = $(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.45) cur = id; }
  if ($("games") && $("games").getBoundingClientRect().top < innerHeight * 0.45) cur = "fun";
  if ($("story") && $("story").getBoundingClientRect().top < innerHeight * 0.45) cur = "";
  n.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.dataset.bn === cur)); }

/* intro: once per visit, never longer than ~1.4s */
(() => {
  const el = $("intro"); if (!el) return;
  let seen = false; try { seen = sessionStorage.getItem("villa_intro") === "1"; sessionStorage.setItem("villa_intro", "1"); } catch (e) {}
  if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.remove(); return; }
  document.documentElement.classList.add("introing");
  setTimeout(() => { el.classList.add("out"); document.documentElement.classList.remove("introing"); setTimeout(() => el.remove(), 700); }, 1300);
})();

/* scroll progress, nav state, back to top */
const nav = document.querySelector(".nav"), prog = $("sprog"), top = $("totop");
let ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  if (prog) prog.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
  nav && nav.classList.toggle("scrolled", y > 40);
  top && top.classList.toggle("on", y > innerHeight * 1.2);
  bnSpy();
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* marquee */
function marquee() {
  const tr = $("mtrack"); if (!tr) return;
  const one = V.M.map((m) => `<span class="mi"><img src="${V.logo(m)}" alt=""><b>${V.esc(V.nm(m))}</b><small class="ltr">@${V.esc(m.hd)}</small>${V.isLive(m) ? `<em><i class="dot"></i>${t("live")}</em>` : ""}</span><span class="ms">✦</span>`).join("");
  tr.innerHTML = one + one + one;
}

/* live stage: Kick's own embedded player */
let stageSlug = null;
function liveStage() {
  const sec = $("livestage"); if (!sec) return;
  const live = V.M.filter((m) => V.isLive(m)).sort((a, b) => ((S.live[b.slug] || {}).viewers || 0) - ((S.live[a.slug] || {}).viewers || 0));
  if (!live.length) { sec.hidden = true; stageSlug = null; $("lsplayer").innerHTML = ""; return; }
  sec.hidden = false;
  $("lsH").textContent = t("lsH"); $("lsP").textContent = t("lsP");
  if (!live.some((m) => m.slug === stageSlug)) stageSlug = live[0].slug;
  const cur = live.find((m) => m.slug === stageSlug), l = S.live[cur.slug] || {};
  const pl = $("lsplayer");
  if (pl.dataset.slug !== cur.slug) {
    pl.dataset.slug = cur.slug;
    pl.innerHTML = `<iframe src="https://player.kick.com/${encodeURIComponent(cur.slug)}?autoplay=true&muted=true" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${V.esc(V.nm(cur))}"></iframe>`;
  }
  const others = live.filter((m) => m !== cur);
  $("lsside").innerHTML = `<div class="lsnow"><span class="av" style="background-image:url('${V.photo(cur)}')"></span>
      <div><span class="lbadge"><i class="dot"></i>${t("live")}${l.viewers ? ` · <b class="ltr">${V.fmt(l.viewers)}</b> ${t("viewers")}` : ""}</span><h3>${V.esc(V.nm(cur))}</h3></div></div>
    ${l.title ? `<p class="lstitle">${V.esc(l.title)}</p>` : ""}${l.category ? `<span class="lscat">${V.esc(l.category)}</span>` : ""}
    <a class="btn k" href="https://kick.com/${cur.slug}" target="_blank" rel="noopener">${t("watchKick")}</a>
    ${others.length ? `<h4>${t("lsMore")}</h4><div class="lsothers">${others.map((m) => `<button type="button" data-stage="${m.slug}"><span class="av" style="background-image:url('${V.photo(m)}')"></span><b>${V.esc(V.short(m))}</b><small class="ltr">${V.fmt((S.live[m.slug] || {}).viewers)}</small></button>`).join("")}</div>` : ""}`;
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-stage]"); if (!b) return; stageSlug = b.dataset.stage; liveStage(); });

/* numbers */
function allClips() { const o = []; for (const m of V.M) for (const c of (S.clips[m.slug] || [])) o.push({ ...c, m }); return o; }
let statsDone = false;
function stats() {
  const g = $("stgrid"); if (!g) return;
  $("stH").textContent = t("stH"); $("stP").textContent = t("stP");
  const cl = allClips(), first = V.M.map((m) => m.since).sort()[0];
  const meta = !S.full && S.meta, sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const vals = [V.total(), meta ? sum(meta.counts) : cl.length, meta ? sum(meta.views) : cl.reduce((a, c) => a + (c.views || 0), 0), +first.slice(0, 4)];
  g.innerHTML = vals.map((v, i) => `<div class="stcard"><b class="ltr" data-to="${v}" data-plain="${i === 3 ? 1 : ""}">${statsDone || i === 3 ? (i === 3 ? v : V.fmt(v)) : 0}</b><span>${t("st")[i]}</span></div>`).join("");
  if (statsDone || g._io) return;
  const io = g._io = new IntersectionObserver((es) => { if (!es.some((x) => x.isIntersecting)) return; io.disconnect(); statsDone = true;
    g.querySelectorAll("b[data-to]").forEach((b) => { if (b.dataset.plain) return; const to = +b.dataset.to, t0 = performance.now();
      const step = (n) => { const p = Math.min(1, (n - t0) / 1600), e = 1 - Math.pow(1 - p, 3); b.textContent = V.fmt(Math.round(to * e)); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }); }, { threshold: .35 });
  io.observe(g);
}

/* hall of fame: top clip per member */
const okT = (s) => s && s.replace(/[\sه.!؟?]/g, "").length >= 3;
function hof() {
  const r = $("hofrow"); if (!r) return;
  $("hofH").textContent = t("hofH"); $("hofP").textContent = t("hofP");
  const picks = V.M.map((m) => { const l = (S.clips[m.slug] || []).slice().sort((a, b) => (b.views || 0) - (a.views || 0)); const c = l.find((x) => okT(x.title)) || l[0]; return c && { ...c, m }; })
    .filter(Boolean).sort((a, b) => (b.views || 0) - (a.views || 0));
  if (!picks.length) { $("hof").hidden = true; return; }
  $("hof").hidden = false;
  r.innerHTML = picks.map((c, i) => `<button type="button" class="hofcard" data-hof="${V.esc(c.id)}">
    <span class="hth">${c.thumb ? `<img src="${V.esc(c.thumb)}" alt="" loading="lazy" onerror="this.remove()">` : ""}<span class="hrank">${i + 1}</span><span class="play"><i></i></span></span>
    <span class="hmeta"><img src="${V.logo(c.m)}" alt=""><span><b>${V.esc(c.title)}</b><small>${V.esc(V.short(c.m))} · <span class="ltr">${V.fmt(c.views)}</span> ${t("views")}</small></span></span></button>`).join("");
  r._picks = picks;
}
document.addEventListener("click", (e) => { const b = e.target.closest("[data-hof]"); if (!b) return; const c = ($("hofrow")._picks || []).find((x) => x.id === b.dataset.hof); if (c) V.playClip(c); });

/* reveal on scroll (elements already above the fold, or re-rendered later, show at once) */
const SEL = ".sec-h, .lrow, .stcard, .hofcard, .race, .villa-band svg, .gcard, .about, .tl a, .story-c > div, .follow .wrap > div";
const rio = "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); rio.unobserve(x.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
function scan() {
  if (!rio) return;
  document.querySelectorAll(SEL).forEach((el, i) => {
    if (el.classList.contains("rv")) return;
    el.classList.add("rv");
    if (el.getBoundingClientRect().top < innerHeight * 0.92) { el.classList.add("in"); return; }
    el.style.setProperty("--d", (i % 4) * 70 + "ms"); rio.observe(el);
  });
}
let scanQ = 0; new MutationObserver(() => { cancelAnimationFrame(scanQ); scanQ = requestAnimationFrame(scan); }).observe(document.body, { childList: true, subtree: true });

/* gentle tilt on member photos (mouse only) */
if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.addEventListener("pointermove", (e) => { const p = e.target.closest && e.target.closest(".lpic"); if (!p) return; const b = p.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    p.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`; p.style.setProperty("--gx", (x + .5) * 100 + "%"); p.style.setProperty("--gy", (y + .5) * 100 + "%"); });
  document.addEventListener("pointerout", (e) => { const p = e.target.closest && e.target.closest(".lpic"); if (p && !p.contains(e.relatedTarget)) p.style.transform = ""; });
}

function all() { bnav(); marquee(); liveStage(); stats(); hof(); scan(); }
addEventListener("villa:data", all); addEventListener("villa:lang", all); addEventListener("villa:live", () => { marquee(); liveStage(); });
addEventListener("villa:clips", stats);
all();
}
