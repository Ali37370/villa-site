{
"use strict";
/* تحدي الفلة اليومي + بطاقة "أنا من جمهور الفلة" */
const V = window.VILLA; if (!V) throw new Error("VILLA missing");
const $ = (id) => document.getElementById(id);
const esc = V.esc;
const L = {
  ar: { start: "ابدأ تحدي اليوم", q: (i) => `سؤال ${i} من 5`, whose: "هذا الكليب من قناة مين؟", next: "التالي", finish: "شوف نتيجتي",
    sending: "نحسب نتيجتك…", res: (c) => `جبت ${c} من 5`, pts: "نقطة", streak: "يوم ورا يوم", total: "مجموع نقاطك", bonus: "منها مكافأة السلسلة",
    back: "التحدي الجاي بعد", done: "لعبت تحدي اليوم ✓", yours: "اخترت", right: "الصح", makeCard: "سوّ بطاقتك",
    err: "التحدي ما اشتغل الحين، جرب بعد شوي.", limit: "وصلت الحد اليومي من هذا الجهاز.", intro: "نشغّل لك 5 كليبات حقيقية من بثوثهم، وانت خمّن كل كليب من قناة مين. كل جواب صح بـ10 نقاط، والـ5 من 5 لها 10 زيادة، وكل يوم تلعب ورا بعض يزيد نقاطك.",
    nickL: "اسمك المستعار", nickP: "مثلاً: أبو فهد…", favL: "عضوك المفضل", gen: "اطلع بطاقتي", dl: "حمّل البطاقة", share: "شاركها",
    fanH: "أنا من جمهور الفلة", fanP: "اختار عضوك المفضل واكتب اسمك، وتطلع لك بطاقة تنزلها بالستوري.", fav: "العضو المفضل لي", member: "من جمهور الفلة",
    st1: "يوم ورا يوم", st2: "نقطة بالتحدي", h: "س", mn: "د",
    needId: "عشان تنحسب نقاطك وتدخل الترتيب، سوّ حسابك في الفلة (ALVILLA ID). ياخذ ثواني، بدون إيميل.", joinStart: "سوّ حسابي وابدأ", keep: "سوّ حسابك عشان تنحفظ نقاط اليوم باسمك", keepBtn: "احفظ نقاطي" },
  en: { start: "Start today's challenge", q: (i) => `Question ${i} of 5`, whose: "Whose channel is this clip from?", next: "Next", finish: "See my score",
    sending: "Scoring…", res: (c) => `You got ${c} of 5`, pts: "points", streak: "day streak", total: "Your total points", bonus: "streak bonus included",
    back: "Next challenge in", done: "You played today ✓", yours: "You picked", right: "Answer", makeCard: "Make your card",
    err: "The challenge isn't available right now, try again soon.", limit: "Daily limit reached on this device.", intro: "We play 5 real clips from their streams and you guess whose channel each one is from. Each right answer is 10 points, 5 of 5 gets 10 more, and playing days in a row adds a bonus.",
    nickL: "Your nickname", nickP: "e.g. Abu Fahad…", favL: "Your favourite member", gen: "Make my card", dl: "Download card", share: "Share",
    fanH: "I'm Villa fam", fanP: "Pick your favourite member and your name to get a card for your story.", fav: "My favourite", member: "Villa fam",
    st1: "day streak", st2: "challenge points", h: "h", mn: "m",
    needId: "To count your points and join the rankings, make your Villa account (ALVILLA ID). Takes seconds, no email.", joinStart: "Create account & start", keep: "Make an account to keep today's points", keepBtn: "Keep my points" },
};
const t = (k) => L[V.lang()][k];
const bySlug = (s) => V.M.find((m) => m.slug === s);

let pid = ""; try { pid = localStorage.getItem("villa_pid") || ""; } catch (e) {}
if (!/^[a-z0-9]{16,40}$/i.test(pid)) { const a = new Uint8Array(12); crypto.getRandomValues(a); pid = [...a].map((x) => x.toString(16).padStart(2, "0")).join(""); try { localStorage.setItem("villa_pid", pid); } catch (e) {} }
const G = { st: "load", data: null, i: 0, ans: [], played: null, player: null, err: "" };
const getNick = () => { try { return localStorage.getItem("villa_nick") || ""; } catch (e) { return ""; } };
const getFav = () => { try { return localStorage.getItem("villa_fav") || ""; } catch (e) { return ""; } };

async function load() {
  try {
    const r = await fetch("/api/daily?pid=" + pid); if (!r.ok) throw 0;
    const d = await r.json(); G.data = d; G.player = d.me || d.player; G.legacy = !!d.legacy;
    if (d.played) { G.played = d.played; G.st = "result"; } else G.st = "intro";
  } catch (e) { G.st = "err"; G.err = t("err"); }
  render(); fan();
}

let hls = null;
function playIn(box, c) {
  if (hls) { hls.destroy(); hls = null; }
  box.innerHTML = `<video playsinline muted autoplay loop controls preload="metadata" poster="${esc(c.thumb)}"></video>`;
  const v = box.querySelector("video");
  const fb = () => { if (hls) { hls.destroy(); hls = null; } box.innerHTML = `<img src="${esc(c.thumb)}" alt="">`; };
  v.addEventListener("error", fb);
  if (/\.mp4/.test(c.url)) v.src = c.url;
  else if (window.Hls && window.Hls.isSupported()) { hls = new window.Hls({ maxBufferLength: 20 }); hls.on(window.Hls.Events.ERROR, (e, x) => { if (x.fatal) fb(); }); hls.loadSource(c.url); hls.attachMedia(v); }
  else if (v.canPlayType("application/vnd.apple.mpegurl")) v.src = c.url;
  else return fb();
  v.play && v.play().catch(() => {});
}
function untilMidnight() { const now = Date.now(), r = new Date(now + 3 * 3600e3); const next = Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), r.getUTCDate() + 1) - 3 * 3600e3; const m = Math.max(0, Math.round((next - now) / 6e4)); return `${Math.floor(m / 60)}${t("h")} ${m % 60}${t("mn")}`; }
const dots = (n) => `<div class="ddots">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < n ? "on" : ""}${i === n ? " cur" : ""}"></i>`).join("")}</div>`;
const statRow = (p) => p ? `<div class="dstats"><div><b class="ltr">${p.streak || 0}</b><span>${t("streak")}</span></div><div><b class="ltr">${V.fmt(p.total || 0)}</b><span>${t("total")}</span></div></div>` : "";

function render() {
  const box = $("dly"); if (!box) return;
  if (hls && G.st !== "q") { hls.destroy(); hls = null; }
  if (G.st === "load") { box.innerHTML = `<div class="dload"><i></i><i></i><i></i></div>`; return; }
  if (G.st === "err") { box.innerHTML = `<p class="dmsg">${esc(G.err)}</p>`; return; }
  if (G.st === "intro") {
    const me = V.id && V.id.me();
    box.innerHTML = `<div class="dintro"><span class="dday ltr">${esc(G.data.day)}</span><h3>${esc(t("whose"))}</h3><p>${esc(t("intro"))}</p>${statRow(me || G.player)}
      ${me || !V.id || V.id.off() ? `<button class="btn r big" type="button" data-d="start">${esc(t("start"))}</button>` : `<p class="dneed">${esc(t("needId"))}</p><button class="btn r big" type="button" data-d="join">${esc(t("joinStart"))}</button>`}</div>`; return; }
  if (G.st === "q") {
    const q = G.data.qs[G.i], picked = G.ans[G.i];
    box.innerHTML = `<div class="dq">${dots(G.i)}<div class="dqh"><span>${esc(t("q")(G.i + 1))}</span><b>«${esc(q.title)}»</b></div>
      <div class="dvid" id="dvid"></div>
      <div class="dopts">${V.M.map((m) => `<button type="button" data-pick="${m.slug}" aria-pressed="${picked === m.slug}"><img src="${V.logo(m)}" alt="" width="48" height="48">${esc(V.short(m))}</button>`).join("")}</div>
      <button class="btn r big" type="button" data-d="next" ${picked ? "" : "disabled"}>${esc(G.i === 4 ? t("finish") : t("next"))}</button></div>`;
    playIn($("dvid"), q); return; }
  if (G.st === "send") { box.innerHTML = `<div class="dload"><i></i><i></i><i></i></div><p class="dmsg">${esc(t("sending"))}</p>`; return; }
  if (G.st === "result") {
    const p = G.played, qs = G.data.qs;
    box.innerHTML = `<div class="dres"><span class="ddone">${esc(t("done"))}</span>
      <div class="dscore"><b class="ltr">${p.correct}<small>/5</small></b><div><h3>${esc(t("res")(p.correct))}</h3><p><b class="ltr">+${p.points}</b> ${esc(t("pts"))}${p.bonus && p.correct ? ` · ${esc(t("bonus"))} <span class="ltr">+${p.bonus}</span>` : ""}</p></div></div>
      ${statRow(G.player)}
      <ol class="drev">${qs.map((q, i) => { const ok = p.answers[i] === p.right[i], r = bySlug(p.right[i]), y = bySlug(p.answers[i]);
        return `<li class="${ok ? "ok" : "no"}"><img class="th" src="${esc(q.thumb)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span><b>${esc(q.title)}</b><small>${esc(t("right"))}: ${esc(r ? V.short(r) : "")}${ok ? "" : ` · ${esc(t("yours"))}: ${esc(y ? V.short(y) : "")}`}</small></span><i>${ok ? "✓" : "✗"}</i></li>`; }).join("")}</ol>
      <p class="dback">${esc(t("back"))} <b class="ltr">${untilMidnight()}</b></p>
      ${G.legacy && V.id && !V.id.me() && !V.id.off() ? `<p class="dneed">${esc(t("keep"))}</p><button class="btn r" type="button" data-d="keep">${esc(t("keepBtn"))}</button>` : ""}
      <a class="btn g" href="#fan" data-d="card">${esc(t("makeCard"))}</a></div>`; }
}

document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-d],[data-pick]"); if (!b || !$("dly").contains(b)) return;
  if (b.dataset.pick) { G.ans[G.i] = b.dataset.pick; $("dly").querySelectorAll("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", x === b)); $("dly").querySelector('[data-d="next"]').disabled = false; return; }
  const d = b.dataset.d;
  if (d === "join") { V.id.openJoin(async () => { await load(); if (G.st === "intro") { G.st = "q"; G.i = 0; G.ans = []; render(); } }); return; }
  if (d === "keep") { V.id.openJoin(() => load()); return; }
  if (d === "start") { G.st = "q"; G.i = 0; G.ans = []; render(); $("daily").scrollIntoView({ block: "start" }); }
  else if (d === "next") {
    if (!G.ans[G.i]) return;
    if (G.i < 4) { G.i++; render(); return; }
    G.st = "send"; render();
    try {
      const r = await fetch("/api/daily", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ day: G.data.day, answers: G.ans, pid }), credentials: "same-origin" });
      const j = await r.json();
      if (j.played) { G.played = j.played; G.player = j.me || j.player; G.legacy = !!j.legacy; G.st = "result"; if (V.id && !j.legacy) { V.id.refresh(); V.id.toastBadges(j.new_badges); } }
      else if (j.error === "no_session" && V.id) { const keep = G.ans.slice(); V.id.openJoin(async () => { G.ans = keep; G.st = "send"; render(); const r2 = await fetch("/api/daily", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ day: G.data.day, answers: keep }), credentials: "same-origin" }); const j2 = await r2.json(); if (j2.played) { G.played = j2.played; G.player = j2.me; G.st = "result"; V.id.refresh(); } else { G.st = "err"; G.err = t("err"); } render(); fan(); }); G.st = "q"; G.i = 4; render(); return; }
      else if (j.error === "new_day") { G.st = "load"; render(); return load(); }
      else { G.st = "err"; G.err = j.error === "limit" ? t("limit") : t("err"); }
    } catch (x) { G.st = "err"; G.err = t("err"); }
    render(); fan();
  }
});

/* ---------- fan card ---------- */
let F = { fav: getFav() || "osamah", nick: getNick(), url: null };
function fan() {
  const box = $("fan"); if (!box) return;
  box.innerHTML = `<h3>${esc(t("fanH"))}</h3><p>${esc(t("fanP"))}</p>
    <label class="flabel">${esc(t("nickL"))}<input id="fnick" name="nick" maxlength="20" spellcheck="false" placeholder="${esc(t("nickP"))}" value="${esc(F.nick)}" autocomplete="nickname"></label>
    <span class="flabel">${esc(t("favL"))}</span>
    <div class="ffav">${V.M.map((m) => `<button type="button" data-fav="${m.slug}" aria-pressed="${F.fav === m.slug}" aria-label="${esc(V.nm(m))}"><b class="fbox"><img class="fph" src="${m.full || V.photo(m)}" alt="" loading="lazy"><i class="fck" aria-hidden="true"></i></b><span>${esc(V.short(m))}</span></button>`).join("")}</div>
    <button class="btn r big" type="button" id="fgen">${esc(t("gen"))}</button>
    <div class="fout" id="fout" hidden><img id="fimg" alt=""><div class="fbtns"><a class="btn k" id="fdl" download="villa-card.png">${esc(t("dl"))}</a><button class="btn g" type="button" id="fsh" hidden>${esc(t("share"))}</button></div></div>`;
  if (F.url) showCard();
}
document.addEventListener("click", (e) => {
  const f = e.target.closest("[data-fav]"); if (f) { F.fav = f.dataset.fav; try { localStorage.setItem("villa_fav", F.fav); } catch (x) {} document.querySelectorAll("[data-fav]").forEach((x) => x.setAttribute("aria-pressed", x === f)); return; }
  if (e.target.closest("#fgen")) makeCard();
  if (e.target.closest("#fsh")) shareCard();
});
document.addEventListener("input", (e) => { if (e.target.id === "fnick") { F.nick = e.target.value.slice(0, 20); try { localStorage.setItem("villa_nick", F.nick); } catch (x) {} } });

const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
function cover(ctx, img, x, y, w, h) { const s = Math.max(w / img.width, h / img.height), iw = img.width * s, ih = img.height * s; ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) * 0.15, iw, ih); }
async function makeCard() {
  const m = bySlug(F.fav) || V.M[0], W = 1080, H = 1350;
  const btn = $("fgen"); btn.disabled = true;
  try {
    await Promise.all(["400 80px Lalezar", "700 40px 'IBM Plex Sans Arabic'", "400 60px 'Bebas Neue'"].map((f) => document.fonts.load(f).catch(() => {})));
    const [ph, lg] = await Promise.all([loadImg(m.full || V.photo(m)), loadImg(V.logo(m))]);
    const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    x.fillStyle = "#0c0b10"; x.fillRect(0, 0, W, H);
    x.save(); x.beginPath(); x.rect(0, 0, W, 960); x.clip(); cover(x, ph, 0, 0, W, 960); x.restore();
    let g = x.createLinearGradient(0, 480, 0, 960); g.addColorStop(0, "rgba(12,11,16,0)"); g.addColorStop(1, "#0c0b10"); x.fillStyle = g; x.fillRect(0, 480, W, 482);
    x.fillStyle = "#0c0b10"; x.fillRect(0, 958, W, H - 958);
    g = x.createRadialGradient(W / 2, 1150, 40, W / 2, 1150, 700); g.addColorStop(0, "rgba(227,38,47,.22)"); g.addColorStop(1, "rgba(227,38,47,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // gold frame
    x.strokeStyle = "rgba(230,182,94,.55)"; x.lineWidth = 3; x.beginPath(); x.roundRect(28, 28, W - 56, H - 56, 36); x.stroke();
    // brand top
    x.direction = "rtl"; x.textAlign = "center"; x.fillStyle = "#f4efe6"; x.font = "400 44px Lalezar";
    x.save(); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 20; x.fillText("قروب الفلة", W / 2, 100); x.restore();
    // logo badge
    x.save(); x.beginPath(); x.arc(W / 2, 880, 78, 0, Math.PI * 2); x.closePath(); x.fillStyle = "#0c0b10"; x.fill(); x.clip(); x.drawImage(lg, W / 2 - 74, 806, 148, 148); x.restore();
    x.lineWidth = 6; x.strokeStyle = "#e6b65e"; x.beginPath(); x.arc(W / 2, 880, 78, 0, Math.PI * 2); x.stroke();
    // title
    g = x.createLinearGradient(0, 960, 0, 1040); g.addColorStop(0, "#ffe3a6"); g.addColorStop(1, "#e6b65e");
    x.fillStyle = g; x.font = "400 88px Lalezar"; x.fillText(V.lang() === "ar" ? "أنا من جمهور الفلة" : "I'M VILLA FAM", W / 2, 1035);
    const nick = (F.nick || "").trim();
    x.fillStyle = "#f4efe6"; x.font = "700 46px 'IBM Plex Sans Arabic'"; if (nick) x.fillText(nick, W / 2, 1110);
    x.fillStyle = "#a7a0b0"; x.font = "600 30px 'IBM Plex Sans Arabic'";
    x.fillText(`${t("fav")}: ${V.nm(m)}`, W / 2, nick ? 1165 : 1110);
    const p = (V.id && V.id.me()) || G.player;
    if (p && p.total) { x.fillStyle = "#e6b65e"; x.font = "700 28px 'IBM Plex Sans Arabic'"; x.fillText(`${p.streak} ${t("st1")}   |   ${p.total} ${t("st2")}`, W / 2, nick ? 1218 : 1165); }
    x.direction = "ltr"; x.fillStyle = "rgba(244,239,230,.55)"; x.font = "400 34px 'Bebas Neue'"; x.fillText("GROUP-ALVILLA.NETLIFY.APP", W / 2, H - 58);
    F.blob = await new Promise((ok) => c.toBlob(ok, "image/png"));
    if (F.url) URL.revokeObjectURL(F.url); F.url = URL.createObjectURL(F.blob);
    showCard();
  } catch (e) { V.S && document.getElementById("toast") && (document.getElementById("toast").textContent = t("err")); }
  btn.disabled = false;
}
function showCard() {
  $("fout").hidden = false; $("fimg").src = F.url; $("fdl").href = F.url;
  const file = F.blob && new File([F.blob], "villa-card.png", { type: "image/png" });
  $("fsh").hidden = !(file && navigator.canShare && navigator.canShare({ files: [file] }));
}
async function shareCard() { try { await navigator.share({ files: [new File([F.blob], "villa-card.png", { type: "image/png" })], title: t("fanH"), text: "group-alvilla.netlify.app" }); } catch (e) {} }

addEventListener("villa:lang", () => { render(); fan(); });
addEventListener("villa:me", () => { if (G.st === "intro") render(); });
render(); fan(); load();
}
