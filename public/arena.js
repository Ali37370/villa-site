{
"use strict";
/* دوري الفلة: league table per period, team standings, team picker */
const V = window.VILLA; if (!V) throw new Error("VILLA missing");
const $ = (id) => document.getElementById(id);
const esc = V.esc;
const L = {
  ar: { h: "دوري الفلة", p: "النقاط من تحدي الفلة اليومي. الفرق تجمع نقاط مشجعينها.", per: { day: "اليوم", week: "الأسبوع", month: "الشهر", all: "الكل" },
    teams: "ترتيب الفرق", players: "أفضل اللاعبين", team: (n) => "فريق " + n, members: (n) => `${V.fmt(n)} مشجع`, pts: "نقطة",
    more: "اعرض أفضل 100", less: "اعرض أقل", empty: "ما أحد جمع نقاط في هالفترة. العب تحدي اليوم وكن أول واحد.", play: "العب تحدي اليوم",
    mine: (r, p) => `مركزك #${V.fmt(r)} · ${V.fmt(p)} نقطة`, mineNone: "ما جمعت نقاط في هالفترة للحين.", join: "سوّ حسابك وادخل الدوري",
    pick: "اختار فريقك", change: "غيّر فريقك", yourTeam: "فريقك", pickH: "اختار فريقك", pickP: "نقاطك من التحدي تنضاف لفريقك. تقدر تغيّر فريقك مرة كل 30 يوم.", confirm: "انضم للفريق", wait: "تقدر تغيّر فريقك بعد ", err: "ما زبط، جرب مرة ثانية.", badges: "وسام", off: "الدوري يرجع لما تشتغل الحسابات." },
  en: { h: "Villa league", p: "Points come from the daily challenge. Teams add up their fans' points.", per: { day: "Today", week: "Week", month: "Month", all: "All time" },
    teams: "Team standings", players: "Top players", team: (n) => "Team " + n, members: (n) => `${V.fmt(n)} fans`, pts: "pts",
    more: "Show top 100", less: "Show fewer", empty: "Nobody has points for this period yet. Play today's challenge and be first.", play: "Play today's challenge",
    mine: (r, p) => `You're #${V.fmt(r)} · ${V.fmt(p)} pts`, mineNone: "No points in this period yet.", join: "Make an account to join the league",
    pick: "Pick your team", change: "Change team", yourTeam: "Your team", pickH: "Pick your team", pickP: "Your challenge points count for your team. You can switch once every 30 days.", confirm: "Join team", wait: "You can switch team after ", err: "That didn't work, try again.", badges: "badges", off: "The league is back once accounts are running." },
};
const t = (k) => L[V.lang()][k];
const bySlug = (s) => V.M.find((m) => m.slug === s);
const A = { p: "week", data: null, me: null, full: false, req: 0 };

async function load() {
  const n = ++A.req, id = V.id, signed = id && id.me();
  try {
    const r = await fetch(`/api/arena?p=${A.p}${signed ? "&me=1" : ""}`, { credentials: "same-origin" });
    if (!r.ok) throw 0;
    const d = await r.json(); if (n !== A.req) return;
    A.data = d; A.me = d.me || null;
  } catch (e) { if (n === A.req) A.data = { off: true }; }
  render();
}

function render() {
  const box = $("arenaBox"); if (!box) return;
  $("arenaH").textContent = t("h"); $("arenaP").textContent = t("p");
  const d = A.data, me = V.id && V.id.me();
  const tabs = `<div class="seg atabs2" role="group">${Object.entries(t("per")).map(([k, l]) => `<button type="button" data-ap="${k}" aria-pressed="${A.p === k}">${esc(l)}</button>`).join("")}</div>`;
  if (!d) { box.innerHTML = tabs + `<div class="dload"><i></i><i></i><i></i></div>`; return; }
  if (d.off) { box.innerHTML = tabs + `<p class="dmsg">${esc(t("off"))}</p>`; return; }
  const maxT = Math.max(1, ...d.teams.map((x) => x.pts));
  const teams = d.teams.map((x, i) => { const m = bySlug(x.team), mine = me && me.team === x.team;
    return `<li class="${mine ? "mine" : ""}"><span class="tr">${i + 1}</span><img src="${m.full || V.photo(m)}" alt="" width="44" height="44" loading="lazy">
      <span class="tn"><b>${esc(t("team")(V.short(m)))}</b><small>${esc(t("members")(x.members))}${mine ? ` · ${esc(t("yourTeam"))}` : ""}</small><i style="--w:${Math.round((x.pts / maxT) * 100)}%"></i></span>
      <b class="tp ltr">${V.fmt(x.pts)}</b></li>`; }).join("");
  const rows = (A.full ? d.board : d.board.slice(0, 10)).map((p) => { const m = bySlug(p.team || p.fav);
    return `<li class="${p.rk <= 3 ? "top t" + p.rk : ""}${me && me.handle === p.handle ? " mine" : ""}"><span class="pr ltr">${p.rk}</span>
      <a href="/fan/${esc(p.handle)}">${m ? `<img src="${V.logo(m)}" alt="" width="32" height="32">` : `<i class="noav">${esc(p.nick.slice(0, 1))}</i>`}<b>${esc(p.nick)}</b></a>
      ${p.team ? `<small class="ptm">${esc(V.short(bySlug(p.team)))}</small>` : "<small></small>"}<b class="pp ltr">${V.fmt(p.pts)}</b></li>`; }).join("");
  let mine = "";
  if (me) mine = `<div class="amine"><span>${A.me && A.me.pts ? esc(t("mine")(A.me.rank, A.me.pts)) : esc(t("mineNone"))}</span><button class="btn g" type="button" data-apick>${esc(me.team ? t("change") : t("pick"))}</button></div>`;
  else if (V.id && !V.id.off()) mine = `<div class="amine"><span>${esc(t("join"))}</span><button class="btn r" type="button" data-ajoin>${esc(t("pick"))}</button></div>`;
  box.innerHTML = tabs + mine + `<div class="agrid">
    <section class="acol"><h3>${esc(t("teams"))}</h3><ol class="tlist">${teams}</ol></section>
    <section class="acol"><h3>${esc(t("players"))}</h3>${d.board.length ? `<ol class="plist">${rows}</ol>${d.board.length > 10 ? `<button class="btn g amore" type="button" data-amore>${esc(A.full ? t("less") : t("more"))}</button>` : ""}` : `<p class="idmut">${esc(t("empty"))}</p><a class="btn r" href="#daily">${esc(t("play"))}</a>`}</section></div>`;
}

/* team picker */
function openPick() {
  const me = V.id.me(); if (!me) return;
  document.querySelectorAll(".idmodal").forEach((m) => m.remove());
  let sel = me.team || me.fav || "";
  const d = document.createElement("div"); d.className = "modal idmodal"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
  d.innerHTML = `<div class="mbox"><button class="mx" type="button" data-aclose aria-label="close">✕</button><h3>${esc(t("pickH"))}</h3><p class="idmut">${esc(t("pickP"))}</p>
    <div class="ffav">${V.M.map((m) => `<button type="button" data-ateam="${m.slug}" aria-pressed="${sel === m.slug}" aria-label="${esc(V.nm(m))}"><b class="fbox"><img class="fph" src="${m.full || V.photo(m)}" alt="" loading="lazy"><i class="fck" aria-hidden="true"></i></b><span>${esc(V.short(m))}</span></button>`).join("")}</div>
    <p class="iderr" role="alert"></p><button class="btn r big" type="button" data-aok ${sel ? "" : "disabled"}>${esc(t("confirm"))}</button></div>`;
  document.body.appendChild(d);
  d.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-ateam]");
    if (b) { sel = b.dataset.ateam; d.querySelectorAll("[data-ateam]").forEach((x) => x.setAttribute("aria-pressed", x === b)); d.querySelector("[data-aok]").disabled = false; return; }
    if (e.target.closest("[data-aclose]")) { d.remove(); return; }
    const ok = e.target.closest("[data-aok]"); if (!ok || !sel) return;
    ok.disabled = true;
    const r = await fetch("/api/me", { method: "POST", headers: { "content-type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ action: "team", team: sel }) });
    const j = await r.json().catch(() => ({}));
    ok.disabled = false;
    if (j.error === "team_wait") { d.querySelector(".iderr").textContent = t("wait") + new Date(j.until).toLocaleDateString(V.lang() === "ar" ? "ar-SA-u-nu-latn" : "en-GB"); return; }
    if (j.error || !j.me) { d.querySelector(".iderr").textContent = t("err"); return; }
    d.remove(); V.id.refresh(); if (V.id.toastBadges) V.id.toastBadges(j.new_badges); load();
  });
}

document.addEventListener("click", (e) => {
  const p = e.target.closest("[data-ap]"); if (p) { A.p = p.dataset.ap; A.full = false; A.data = null; render(); load(); return; }
  if (e.target.closest("[data-amore]")) { A.full = !A.full; render(); return; }
  if (e.target.closest("[data-apick]")) { openPick(); return; }
  if (e.target.closest("[data-ajoin]")) { V.id.openJoin(() => openPick()); return; }
});
addEventListener("villa:lang", render);
addEventListener("villa:me", () => { if (V.id && V.id.ready()) load(); });
if ("IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: "400px 0px" }); const s = $("arena"); if (s) io.observe(s); }
else load();
render();
}
