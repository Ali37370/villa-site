{
"use strict";
/* ALVILLA ID: account chip, join / recover, /me and /fan/<handle> profile pages */
const V = window.VILLA; if (!V) throw new Error("VILLA missing");
const $ = (id) => document.getElementById(id);
const esc = V.esc;
const L = {
  ar: { join: "سجّل", joinH: "سوّ حسابك في الفلة", joinP: "ALVILLA ID: اسم مستعار وعضوك المفضل بس. بدون إيميل ولا جوال. نقاطك وسلسلتك وترتيبك تنحفظ باسمك.",
    nick: "اسمك المستعار", nickP: "مثلاً: أبو فهد…", fav: "عضوك المفضل", create: "سوّ حسابي", or: "أو", kick: "ادخل بحساب كيك", kickLink: "اربط حساب كيك",
    haveCode: "عندك حساب من جهاز ثاني؟ دخّل رمز الاسترجاع", code: "رمز الاسترجاع", restore: "رجّع حسابي",
    recH: "احفظ رمز الاسترجاع", recP: "هذا الرمز يرجّع لك حسابك لو غيرت جوالك أو مسحت المتصفح. ما راح يطلع لك مرة ثانية، صوّره أو انسخه.", copy: "انسخ", copied: "انسخ ✓", saved: "حفظته",
    level: "المستوى", points: "نقطة", rank: "الترتيب", streak: "يوم ورا يوم", bestStreak: "أطول سلسلة", days: "أيام لعبها", bestDaily: "أفضل نتيجة", joined: "انضم", of: "من",
    recent: "آخر التحديات", noRecent: "ما لعب التحدي اليومي للحين.", share: "انسخ رابط بروفايلي", edit: "عدّل", save: "احفظ", logout: "اطلع من الحساب",
    nickWait: "تقدر تغيّر اسمك مرة كل 30 يوم.", play: "العب تحدي اليوم", notFound: "ما لقينا هذا البروفايل.", back: "الرئيسية", fanOf: "يشجّع", kickOn: "مربوط بكيك",
    err: { nick_len: "الاسم لازم يكون من 2 إلى 20 حرف.", nick_chars: "الاسم فيه رموز ما نقبلها.", nick_bad: "اختار اسم ثاني.", limit: "محاولات كثيرة، جرب بعدين.", bad_code: "الرمز غلط.", nick_wait: "تقدر تغيّر اسمك مرة كل 30 يوم.", db_not_ready: "الحسابات تجهز، جرب بعد شوي.", def: "صار خطأ، جرب مرة ثانية." },
    kickMsg: { new: "تم! سوّينا لك حساب بحساب كيك.", login: "رجعت لحسابك ✓", linked: "ربطنا حساب كيك بحسابك ✓", cancel: "لغيت الدخول بكيك.", fail: "ما زبط الدخول بكيك، جرب مرة ثانية.", expired: "انتهت المهلة، جرب مرة ثانية.", off: "الدخول بكيك مو جاهز للحين.", banned: "هذا الحساب موقوف.", limit: "محاولات كثيرة، جرب بعدين." },
    tagline: "مو مجرد قروب.. هذي فلتنا، وأنتم أهلها." },
  en: { join: "Join", joinH: "Make your Villa account", joinP: "ALVILLA ID: just a nickname and your favourite member. No email, no phone. Your points, streak and rank are saved to your name.",
    nick: "Nickname", nickP: "e.g. Abu Fahad…", fav: "Favourite member", create: "Create my account", or: "or", kick: "Sign in with Kick", kickLink: "Link your Kick account",
    haveCode: "Have an account on another device? Enter your recovery code", code: "Recovery code", restore: "Restore my account",
    recH: "Save your recovery code", recP: "This code brings your account back if you change phones or clear your browser. It won't be shown again, so screenshot or copy it.", copy: "Copy", copied: "Copied ✓", saved: "I saved it",
    level: "Level", points: "points", rank: "Rank", streak: "day streak", bestStreak: "Best streak", days: "Days played", bestDaily: "Best score", joined: "Joined", of: "of",
    recent: "Recent challenges", noRecent: "No daily challenges yet.", share: "Copy my profile link", edit: "Edit", save: "Save", logout: "Log out",
    nickWait: "You can change your name once every 30 days.", play: "Play today's challenge", notFound: "Profile not found.", back: "Home", fanOf: "Fan of", kickOn: "Kick linked",
    err: { nick_len: "Name must be 2 to 20 characters.", nick_chars: "Name has characters we don't accept.", nick_bad: "Pick another name.", limit: "Too many tries, try later.", bad_code: "Wrong code.", nick_wait: "You can change your name once every 30 days.", db_not_ready: "Accounts are being set up, try again soon.", def: "Something went wrong, try again." },
    kickMsg: { new: "Done! Your account was made with Kick.", login: "Welcome back ✓", linked: "Kick linked to your account ✓", cancel: "Kick sign-in cancelled.", fail: "Kick sign-in failed, try again.", expired: "Timed out, try again.", off: "Kick sign-in isn't ready yet.", banned: "This account is suspended.", limit: "Too many tries, try later." },
    tagline: "Not just a group.. this is our villa, and you're family." },
};
const t = (k) => L[V.lang()][k];
const BADGES = [
  ["first_day", "1", "common", "أول يوم", "لعبت أول تحدي يومي", "First day", "Played your first daily challenge"],
  ["team", "ف", "common", "عضو فريق", "انضميت لفريق", "Team player", "Joined a team"],
  ["pts100", "100", "common", "100 نقطة", "جمعت 100 نقطة", "100 points", "Reached 100 points"],
  ["streak3", "3", "common", "3 أيام", "لعبت 3 أيام ورا بعض", "3-day streak", "Played 3 days in a row"],
  ["perfect", "5/5", "rare", "العلامة الكاملة", "جبت 5 من 5 في تحدي", "Perfect score", "Got 5 of 5 in a challenge"],
  ["pts500", "500", "rare", "500 نقطة", "جمعت 500 نقطة", "500 points", "Reached 500 points"],
  ["streak7", "7", "rare", "أسبوع كامل", "لعبت 7 أيام ورا بعض", "Full week", "Played 7 days in a row"],
  ["pts1000", "1K", "epic", "1000 نقطة", "جمعت 1000 نقطة", "1,000 points", "Reached 1,000 points"],
  ["founder", "2026", "epic", "من أول الساكنين", "سجّلت في الفلة قبل 2027", "Early resident", "Joined before 2027"],
  ["streak30", "30", "legend", "شهر كامل", "لعبت 30 يوم ورا بعض", "Full month", "Played 30 days in a row"],
];
const bName = (id) => { const b = BADGES.find((x) => x[0] === id); return b ? (V.lang() === "ar" ? b[3] : b[5]) : id; };
const RAR = { ar: { common: "عادي", rare: "نادر", epic: "مميز", legend: "أسطوري" }, en: { common: "Common", rare: "Rare", epic: "Epic", legend: "Legendary" } };
function badgeGrid(earned, showLocked) {
  const got = new Map((earned || []).map((b) => [b.id, b.at]));
  const list = BADGES.filter((b) => showLocked || got.has(b[0]));
  if (!list.length) return "";
  return `<ul class="badges">${list.map((b) => { const on = got.has(b[0]), ar = V.lang() === "ar";
    return `<li class="bd ${b[2]}${on ? "" : " locked"}" title="${esc(ar ? b[4] : b[6])}"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><circle cx="32" cy="32" r="24"/><text x="32" y="38" text-anchor="middle">${esc(b[1])}</text></svg>
      <b>${esc(ar ? b[3] : b[5])}</b><small>${esc(on ? RAR[V.lang()][b[2]] : (ar ? b[4] : b[6]))}</small></li>`; }).join("")}</ul>`;
}
function toastBadges(ids) { if (!ids || !ids.length) return; const n = ids.map(bName).join("، "); setTimeout(() => toast((V.lang() === "ar" ? "وسام جديد: " : "New badge: ") + n), 900); }
const errT = (e) => t("err")[e] || t("err").def;
const bySlug = (s) => V.M.find((m) => m.slug === s);
const toast = (m) => { const el = $("toast"); if (!el) return; el.textContent = m; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); };
const level = (pts) => { const l = Math.floor(Math.sqrt((pts || 0) / 40)) + 1, a = 40 * (l - 1) ** 2, b = 40 * l ** 2; return { l, p: Math.min(100, Math.round(((pts - a) / (b - a)) * 100)), next: b }; };
const ago = (d) => new Date(d).toLocaleDateString(V.lang() === "ar" ? "ar-SA-u-nu-latn" : "en-GB", { year: "numeric", month: "long" });

let ME = null, ready = false, OFF = false, KICK = false;
const ID = { me: () => ME, ready: () => ready, off: () => OFF, openJoin, refresh, toastBadges, bName };
V.id = ID;

async function api(body) {
  const r = await fetch("/api/me", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), credentials: "same-origin" });
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (!r.ok && !j.error) j.error = "def";
  return j;
}
async function refresh() {
  try { const r = await fetch("/api/me", { credentials: "same-origin" }); const j = await r.json(); ME = j.me || null; OFF = !!j.off; KICK = !!j.kick; } catch (e) { ME = null; OFF = true; }
  ready = true; chip(); dispatchEvent(new Event("villa:me")); if (V.onPage()) page();
}
function setMe(me) { ME = me || null; chip(); dispatchEvent(new Event("villa:me")); if (V.onPage()) page(); }
const legacyPid = () => { try { return localStorage.getItem("villa_pid") || ""; } catch (e) { return ""; } };

function chip() {
  const a = $("acct"); if (!a) return;
  a.hidden = OFF;
  if (ME) { const m = bySlug(ME.fav); a.innerHTML = `${m ? `<img src="${V.logo(m)}" alt="" width="48" height="48">` : `<i class="lvl">${level(ME.total).l}</i>`}<span>${esc(ME.nick)}</span>`; a.classList.add("in"); }
  else { a.innerHTML = `<span>${esc(t("join"))}</span>`; a.classList.remove("in"); }
}

/* ---------- join / recover ---------- */
const favPicker = (sel) => `<div class="ffav idfav">${V.M.map((m) => `<button type="button" data-idfav="${m.slug}" aria-pressed="${sel === m.slug}" aria-label="${esc(V.nm(m))}"><b class="fbox"><img class="fph" src="${m.full || V.photo(m)}" alt="" loading="lazy"><i class="fck" aria-hidden="true"></i></b><span>${esc(V.short(m))}</span></button>`).join("")}</div>`;
function joinForm() {
  let fav = ""; try { fav = localStorage.getItem("villa_fav") || ""; } catch (e) {}
  let nick = ""; try { nick = localStorage.getItem("villa_nick") || ""; } catch (e) {}
  return `<form class="idjoin" data-idform="join" novalidate><h3>${esc(t("joinH"))}</h3><p>${esc(t("joinP"))}</p>
    <label class="flabel">${esc(t("nick"))}<input name="nick" maxlength="20" required spellcheck="false" placeholder="${esc(t("nickP"))}" value="${esc(nick)}" autocomplete="nickname"></label>
    <span class="flabel">${esc(t("fav"))}</span>${favPicker(fav)}<input type="hidden" name="fav" value="${esc(fav)}">
    <p class="iderr" role="alert"></p>
    <button class="btn r big" type="submit">${esc(t("create"))}</button>
    ${KICK ? `<div class="idor"><span>${esc(t("or"))}</span></div><a class="btn k big" href="/api/auth/kick">${esc(t("kick"))}</a>` : ""}
    <details class="idrec"><summary>${esc(t("haveCode"))}</summary>
      <div class="idrecf"><input name="code" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false" autocapitalize="characters" aria-label="${esc(t("code"))}" dir="ltr" maxlength="24"><button class="btn g" type="button" data-idact="recover">${esc(t("restore"))}</button></div></details>
  </form>`;
}
let joinCb = null;
function openJoin(cb) {
  joinCb = cb || null;
  closeModal();
  const d = document.createElement("div"); d.className = "modal idmodal"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
  d.innerHTML = `<div class="mbox"><button class="mx" type="button" data-idact="close" aria-label="close">✕</button>${joinForm()}</div>`;
  document.body.appendChild(d); d.querySelector("input[name=nick]").focus();
}
function closeModal() { document.querySelectorAll(".idmodal").forEach((m) => m.remove()); }
function showRecovery(code) {
  closeModal();
  const d = document.createElement("div"); d.className = "modal idmodal"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
  d.innerHTML = `<div class="mbox idrecbox"><h3>${esc(t("recH"))}</h3><p>${esc(t("recP"))}</p><code class="ltr">${esc(code)}</code>
    <div class="fbtns"><button class="btn g" type="button" data-idcopy="${esc(code)}">${esc(t("copy"))}</button><button class="btn r" type="button" data-idact="close">${esc(t("saved"))}</button></div></div>`;
  document.body.appendChild(d);
}

document.addEventListener("click", async (e) => {
  const f = e.target.closest("[data-idfav]");
  if (f) { const form = f.closest("form"); form.querySelectorAll("[data-idfav]").forEach((x) => x.setAttribute("aria-pressed", x === f)); form.elements.fav.value = f.dataset.idfav; return; }
  const c = e.target.closest("[data-idcopy]");
  if (c) { try { await navigator.clipboard.writeText(c.dataset.idcopy); c.textContent = t("copied"); } catch (x) {} return; }
  const a = e.target.closest("[data-idact]"); if (!a) return;
  const act = a.dataset.idact;
  if (act === "close") { closeModal(); const cb = joinCb; joinCb = null; if (cb && ME) cb(); return; }
  if (act === "recover") {
    const form = a.closest("form"), code = form.elements.code.value.trim(); if (!code) return;
    a.disabled = true; const j = await api({ action: "recover", code }); a.disabled = false;
    if (j.error) { form.querySelector(".iderr").textContent = errT(j.error); return; }
    setMe(j.me); toast(t("kickMsg").login); closeModal(); if (joinCb) { const cb = joinCb; joinCb = null; cb(); } return;
  }
  if (act === "logout") { await api({ action: "logout" }); setMe(null); return; }
  if (act === "share") { const url = location.origin + "/fan/" + ME.handle; try { if (navigator.share) await navigator.share({ url, title: ME.nick }); else { await navigator.clipboard.writeText(url); toast(t("copied")); } } catch (x) {} return; }
  if (act === "edit") { const box = $("idedit"); if (box) box.hidden = !box.hidden; return; }
});
document.addEventListener("submit", async (e) => {
  const form = e.target.closest("[data-idform]"); if (!form) return; e.preventDefault();
  const btn = form.querySelector("button[type=submit]"), err = form.querySelector(".iderr"); err.textContent = ""; btn.disabled = true;
  if (form.dataset.idform === "join") {
    const nick = form.elements.nick.value, fav = form.elements.fav.value;
    try { localStorage.setItem("villa_nick", nick); if (fav) localStorage.setItem("villa_fav", fav); } catch (x) {}
    const j = await api({ action: "register", nick, fav, pid: legacyPid() });
    btn.disabled = false;
    if (j.error) { err.textContent = errT(j.error); return; }
    setMe(j.me); showRecovery(j.recovery);
  } else if (form.dataset.idform === "edit") {
    const nick = form.elements.nick.value, fav = form.elements.fav.value;
    const j = await api({ action: "update", nick: nick !== ME.nick ? nick : null, fav: fav || null });
    btn.disabled = false;
    if (j.error) { err.textContent = errT(j.error); return; }
    setMe(j.me); toast("✓");
  }
});

/* ---------- profile pages ---------- */
function card(p, mine) {
  const m = bySlug(p.fav), lv = level(p.total);
  return `<section class="idcard">
    <div class="idban"${m ? ` style="background-image:linear-gradient(180deg,rgba(12,11,16,.15),#0c0b10 92%),url('${m.full || V.photo(m)}')"` : ""}></div>
    <div class="idhead">
      <div class="idav">${m ? `<img src="${V.logo(m)}" alt="" width="48" height="48">` : `<b>${esc(p.nick.slice(0, 1))}</b>`}<span class="idlv" title="${esc(t("level"))}">${lv.l}</span></div>
      <div class="idname"><h1>${esc(p.nick)}</h1><span class="ltr">@${esc(p.handle)}</span>
        <div class="idtags">${p.team ? `<span class="tm">${esc(V.lang() === "ar" ? "فريق " : "Team ")}${esc(V.short(bySlug(p.team)))}</span>` : ""}${m ? `<span>${esc(t("fanOf"))} ${esc(V.short(m))}</span>` : ""}${p.kick ? `<span class="k">${esc(t("kickOn"))}</span>` : ""}<span>${esc(t("joined"))} ${esc(ago(p.created_at))}</span></div></div>
    </div>
    <div class="idxp"><div class="idxpbar"><i style="width:${lv.p}%"></i></div><span>${esc(t("level"))} <b class="ltr">${lv.l}</b> · <span class="ltr">${V.fmt(p.total)} / ${V.fmt(lv.next)}</span></span></div>
    <div class="idstats">
      <div class="big"><b class="ltr">${V.fmt(p.total)}</b><span>${esc(t("points"))}</span></div>
      <div class="big"><b class="ltr">#${V.fmt(p.rank)}</b><span>${esc(t("rank"))} <small class="ltr">${esc(t("of"))} ${V.fmt(p.players)}</small></span></div>
      <div><b class="ltr">${p.streak}</b><span>${esc(t("streak"))}</span></div>
      <div><b class="ltr">${p.best_streak}</b><span>${esc(t("bestStreak"))}</span></div>
      <div><b class="ltr">${p.days}</b><span>${esc(t("days"))}</span></div>
      <div><b class="ltr">${p.best_daily}/5</b><span>${esc(t("bestDaily"))}</span></div>
    </div>
    <h2>${esc(V.lang() === "ar" ? "الأوسمة" : "Badges")} <small class="idmut ltr">${(p.badges || []).length} / ${BADGES.length}</small></h2>
    ${badgeGrid(p.badges, mine) || `<p class="idmut">${esc(V.lang() === "ar" ? "ما عنده أوسمة للحين." : "No badges yet.")}</p>`}
    ${mine && !p.team ? `<a class="btn g" href="/#arena">${esc(V.lang() === "ar" ? "اختار فريقك في الدوري" : "Pick your team in the league")}</a>` : ""}
    <h2>${esc(t("recent"))}</h2>
    ${p.recent && p.recent.length ? `<ol class="idrecent">${p.recent.map((r) => `<li><span class="ltr">${esc(r.day)}</span><i style="--w:${r.correct * 20}%"></i><b class="ltr">${r.correct}/5</b><small class="ltr">+${r.points}</small></li>`).join("")}</ol>` : `<p class="idmut">${esc(t("noRecent"))}</p>`}
    ${mine ? `<div class="idacts"><a class="btn r" href="/#daily">${esc(t("play"))}</a><button class="btn g" type="button" data-idact="share">${esc(t("share"))}</button><button class="btn g" type="button" data-idact="edit">${esc(t("edit"))}</button></div>
      <form id="idedit" class="idedit" data-idform="edit" hidden novalidate>
        <label class="flabel">${esc(t("nick"))}<input name="nick" maxlength="20" value="${esc(p.nick)}"></label><small class="idmut">${esc(t("nickWait"))}</small>
        <span class="flabel">${esc(t("fav"))}</span>${favPicker(p.fav)}<input type="hidden" name="fav" value="${esc(p.fav || "")}">
        <p class="iderr" role="alert"></p><button class="btn r big" type="submit">${esc(t("save"))}</button>
        ${p.kick || !KICK ? "" : `<a class="btn k big" href="/api/auth/kick">${esc(t("kickLink"))}</a>`}
        <button class="btn g big" type="button" data-idact="logout">${esc(t("logout"))}</button>
      </form>` : `<div class="idacts"><a class="btn r" href="/#daily">${esc(t("play"))}</a></div>`}
    <p class="idtag">${esc(t("tagline"))}</p>
  </section>`;
}
let pageReq = 0;
async function page() {
  const el = $("idpage"); if (!el) return;
  $("home").hidden = true; $("room").hidden = true; el.hidden = false;
  const n = ++pageReq;
  if (location.pathname === "/me") {
    document.title = "ALVILLA ID";
    if (!ready) { el.innerHTML = `<div class="wrap idwrap"><div class="dload"><i></i><i></i><i></i></div></div>`; return; }
    if (!ME) { el.innerHTML = `<div class="wrap idwrap"><div class="dcard">${joinForm()}</div></div>`; return; }
    let p = { ...ME, recent: [] };
    el.innerHTML = `<div class="wrap idwrap">${card(p, true)}</div>`;
    try { const r = await fetch("/api/fan?h=" + ME.handle + "&t=" + Date.now()); const j = await r.json(); if (n === pageReq && j.profile) el.innerHTML = `<div class="wrap idwrap">${card({ ...ME, recent: j.profile.recent }, true)}</div>`; } catch (e) {}
    return;
  }
  const h = (location.pathname.split("/")[2] || "").toLowerCase();
  el.innerHTML = `<div class="wrap idwrap"><div class="dload"><i></i><i></i><i></i></div></div>`;
  try {
    const r = await fetch("/api/fan?h=" + encodeURIComponent(h)); const j = await r.json();
    if (n !== pageReq) return;
    if (!j.profile) throw 0;
    document.title = j.profile.nick + " · ALVILLA";
    el.innerHTML = `<div class="wrap idwrap">${card(j.profile, ME && ME.handle === j.profile.handle)}</div>`;
  } catch (e) { el.innerHTML = `<div class="wrap idwrap"><div class="dcard"><p class="dmsg">${esc(t("notFound"))}</p><a class="btn r big" href="/">${esc(t("back"))}</a></div></div>`; }
}

/* messages coming back from Kick sign-in */
(() => {
  const q = new URLSearchParams(location.search), k = q.get("kick");
  if (k) { setTimeout(() => toast(t("kickMsg")[k] || t("kickMsg").fail), 400); history.replaceState(null, "", location.pathname); }
  const m = document.cookie.match(/(?:^|;\s*)villa_rec=([A-Z0-9-]{19})/);
  if (m) { document.cookie = "villa_rec=; Path=/me; Max-Age=0; Secure; SameSite=Lax"; setTimeout(() => showRecovery(m[1]), 600); }
})();

addEventListener("villa:lang", () => { chip(); if (V.onPage()) page(); });
chip(); if (V.onPage()) page();
refresh();
}
