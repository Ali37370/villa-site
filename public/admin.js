{
"use strict";
const MEM = [["osamah","أسامة فايز","osamah"],["iikhd7","خالد","khalid"],["turkikhalil","تركي خليل","turki"],["osama3tq","أسامة العتقي","osama3tq"],["itssaad1","سعد","saad"]];
const DAYS = ["السبت","الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"];
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const toast = (m) => { const e = $("toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 2400); };
const blank = () => ({ members: Object.fromEntries(MEM.map(([s]) => [s, { bio_ar: "", bio_en: "", photo: "", clips: [] }])), schedule: [], gallery: [], sponsors: [], products: [], quotes: [], announce: { ar: "", en: "", link: "" }, contact: "", vote: true });
let D = blank(), dirty = false, tab = "members";
const TABS = [["members","الأعضاء"],["schedule","الجدول"],["gallery","المعرض"],["quotes","مين قالها"],["partners","الرعاة والمتجر"],["general","الإعلان والتصويت"],["fans","الجمهور"],["news","الأخبار"]];

function mark() { dirty = true; $("status").textContent = "فيه تعديلات ما انحفظت"; }
window.addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });

/* ---------- login ---------- */
async function boot() {
  let s = { admin: false };
  try { s = await (await fetch("/api/login")).json(); } catch (e) {}
  if (!s.admin) { $("login").hidden = false; if (s.configured === false) $("lerr").textContent = "كلمة السر ما انضبطت في Netlify للحين (VILLA_ADMIN_PASS)."; return; }
  try { const d = await (await fetch("/api/data", { cache: "no-store" })).json(); if (d && !d.empty) D = Object.assign(blank(), d); } catch (e) {}
  for (const [s2] of MEM) D.members[s2] = Object.assign({ bio_ar: "", bio_en: "", photo: "", clips: [] }, D.members[s2] || {});
  $("app").hidden = false; $("bar").hidden = false; render();
}
$("lf").onsubmit = async (e) => { e.preventDefault(); $("lerr").textContent = "";
  const r = await fetch("/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: $("pw").value }) });
  if (r.ok) { $("login").hidden = true; boot(); } else $("lerr").textContent = r.status === 429 ? "محاولات كثير، جرّب بعد عشر دقايق." : "كلمة السر غلط."; };
$("out").onclick = async () => { await fetch("/api/login", { method: "DELETE" }); location.reload(); };

/* ---------- image upload (resized in the browser first) ---------- */
function pickImage() { return new Promise((res) => { const f = $("file"); f.value = ""; f.onchange = () => res(f.files[0] || null); f.click(); }); }
async function shrink(file, max = 1600) {
  const img = await createImageBitmap(file); const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return new Promise((r) => c.toBlob(r, "image/jpeg", .85));
}
async function upload(max) {
  const f = await pickImage(); if (!f) return null;
  toast("جاري الرفع…");
  try { const b = await shrink(f, max); const r = await fetch("/api/upload", { method: "POST", headers: { "content-type": "image/jpeg" }, body: b });
    const j = await r.json(); if (!r.ok) throw new Error(j.error); toast("انرفعت ✓"); return j.url; }
  catch (e) { toast("ما انرفعت الصورة: " + e.message); return null; }
}

/* ---------- panes ---------- */
const memSel = (v, k) => `<select data-k="${k}">${MEM.map(([s, n]) => `<option value="${s}" ${s === v ? "selected" : ""}>${n}</option>`).join("")}</select>`;
const P = {
  members: () => MEM.map(([s, n, id]) => { const m = D.members[s];
    return `<div class="box" data-m="${s}"><h2><img src="/img/${id}.jpg" alt="">${n}</h2>
      <div class="ph"><span class="prev" style="background-image:url('${esc(m.photo || "/img/" + id + ".jpg")}')"></span>
        <div><button class="btn g" type="button" data-act="photo">غيّر الصورة</button> ${m.photo ? `<button class="btn g" type="button" data-act="unphoto">رجّع الشعار</button>` : ""}
        <p class="hintx">الصورة اللي تطلع في بطاقته وصفحته. لو فاضية يطلع شعاره من كيك.</p></div></div>
      <label>النبذة بالعربي</label><textarea data-f="bio_ar" placeholder="لو تركتها فاضية تبقى النبذة الحالية">${esc(m.bio_ar)}</textarea>
      <label>النبذة بالإنجليزي</label><textarea data-f="bio_en" dir="ltr">${esc(m.bio_en)}</textarea>
      <label>كلبات مثبّتة (روابط كيك أو يوتيوب أو تيك توك)</label>
      ${m.clips.map((c, i) => `<div class="row"><input data-c="${i}" data-cf="url" dir="ltr" placeholder="https://kick.com/…" value="${esc(c.url)}"><input data-c="${i}" data-cf="title" placeholder="عنوان الكليب" value="${esc(c.title)}"><button class="del" type="button" data-act="delclip" data-i="${i}">حذف</button></div>`).join("")}
      <button class="btn g add" type="button" data-act="addclip">+ أضف كليب</button></div>`; }).join(""),
  schedule: () => `<div class="box"><h2>جدول البثوث</h2><p class="hintx">كل سطر موعد بث أسبوعي، بتوقيت السعودية.</p>
    ${D.schedule.map((r, i) => `<div class="row" data-i="${i}">${memSel(r.m, "m")}<select data-k="d">${DAYS.map((d, j) => `<option value="${j}" ${j === r.d ? "selected" : ""}>${d}</option>`).join("")}</select><input type="time" data-k="t" value="${esc(r.t)}"><input data-k="title" placeholder="وش البث؟ (اختياري)" value="${esc(r.title)}"><button class="del" type="button" data-act="delrow" data-list="schedule" data-i="${i}">حذف</button></div>`).join("")}
    <button class="btn g add" type="button" data-act="addsched">+ أضف موعد</button></div>`,
  gallery: () => { const SUG = ["داخل الفلة", "البثوث", "الطلعات", "الطبخ", "المقالب", ...MEM.map((m) => m[1])];
    const albums = [...new Set([...D.gallery.map((g) => (g.album || "").trim()).filter(Boolean), ...SUG])];
    return `<div class="box"><h2>معرض الفلة</h2><p class="hintx">صور من داخل الفلة والبثوث. اكتب لكل صورة <b>القسم</b> (مثل: الطلعات، البثوث، أو اسم العضو)، والموقع يقسّم المعرض لأقسام تلقائياً. ترتّبها بالأسهم.</p>
    <datalist id="albums">${albums.map((a) => `<option value="${esc(a)}">`).join("")}</datalist>
    <div class="gl">${D.gallery.map((g, i) => `<div class="gi" data-i="${i}"><div class="im" style="background-image:url('${esc(g.url)}')"></div><input data-k="cap" placeholder="وصف الصورة" value="${esc(g.cap)}"><input data-k="album" list="albums" placeholder="القسم (مثل: الطلعات)" value="${esc(g.album || "")}" maxlength="30"><div class="ctl"><button type="button" data-act="up" data-i="${i}" aria-label="قدّم">▲</button><button type="button" data-act="down" data-i="${i}" aria-label="أخّر">▼</button><button type="button" data-act="delrow" data-list="gallery" data-i="${i}" aria-label="حذف" style="color:#ff7b7b">✕</button></div></div>`).join("")}</div>
    <button class="btn g add" type="button" data-act="addphoto">+ أضف صورة</button></div>`; },
  quotes: () => `<div class="box"><h2>مين قالها؟</h2><p class="hintx">جمل حقيقية قالوها في البثوث، الزوار يخمّنون مين قالها. لازم تكون جملة قالها فعلًا.</p>
    ${D.quotes.map((q, i) => `<div class="row" data-i="${i}">${memSel(q.m, "m")}<input data-k="text" placeholder="الجملة" value="${esc(q.text)}" style="grid-column:span 2"><button class="del" type="button" data-act="delrow" data-list="quotes" data-i="${i}">حذف</button></div>`).join("")}
    <button class="btn g add" type="button" data-act="addquote">+ أضف جملة</button></div>`,
  partners: () => `<div class="box"><h2>الرعاة</h2>
    ${D.sponsors.map((s, i) => `<div class="row" data-list="sponsors" data-i="${i}"><span class="prev" style="width:46px;height:46px;border-radius:10px;background:var(--bg2) center/contain no-repeat;background-image:url('${esc(s.logo)}')"></span><input data-k="name" placeholder="اسم الراعي" value="${esc(s.name)}"><input data-k="link" dir="ltr" placeholder="https://…" value="${esc(s.link)}"><button class="btn g" type="button" data-act="logo" data-i="${i}">الشعار</button><button class="del" type="button" data-act="delrow" data-list="sponsors" data-i="${i}">حذف</button></div>`).join("")}
    <button class="btn g add" type="button" data-act="addspon">+ أضف راعي</button></div>
    <div class="box"><h2>المتجر</h2>
    ${D.products.map((p, i) => `<div class="row" data-list="products" data-i="${i}"><span class="prev" style="width:46px;height:46px;border-radius:10px;background:var(--bg2) center/cover;background-image:url('${esc(p.img)}')"></span><input data-k="name" placeholder="اسم المنتج" value="${esc(p.name)}"><input data-k="price" placeholder="السعر" value="${esc(p.price)}"><input data-k="link" dir="ltr" placeholder="رابط الشراء https://…" value="${esc(p.link)}"><button class="btn g" type="button" data-act="pimg" data-i="${i}">الصورة</button><button class="del" type="button" data-act="delrow" data-list="products" data-i="${i}">حذف</button></div>`).join("")}
    <button class="btn g add" type="button" data-act="addprod">+ أضف منتج</button></div>
    <div class="box"><h2>التواصل للرعاية</h2><label>يطلع تحت قسم الرعاة (إيميل أو حساب)</label><input id="contact" value="${esc(D.contact)}" placeholder="@mawqe3_sa"></div>`,
  general: () => `<div class="box"><h2>صورة الواجهة</h2><p class="hintx">الصورة الكبيرة اللي تطلع أول ما يفتح الموقع. حط صورة القروب مع بعض، والأفضل تكون طولية. إذا ما حطيت صورة تطلع شعاراتهم.</p>
      <div class="ph"><span class="prev" style="background-image:url('${esc(D.hero || "/img/osamah.jpg")}')"></span><button class="btn g" type="button" data-act="hero">ارفع صورة</button>${D.hero ? `<button class="btn g" type="button" data-act="unhero">شيلها</button>` : ""}</div></div>
    <div class="box"><h2>شريط الإعلان</h2><p class="hintx">سطر يطلع فوق الموقع كله، مثل «بث مشترك الليلة الساعة 10». خلّه فاضي عشان يختفي.</p>
    <label>بالعربي</label><input id="an_ar" value="${esc(D.announce.ar)}"><label>بالإنجليزي</label><input id="an_en" dir="ltr" value="${esc(D.announce.en)}"><label>رابط (اختياري)</label><input id="an_link" dir="ltr" placeholder="https://kick.com/…" value="${esc(D.announce.link)}"></div>
    <div class="box"><h2>تصويت نجم الأسبوع</h2><label class="chk"><input type="checkbox" id="vote" ${D.vote !== false ? "checked" : ""}> التصويت شغّال</label>
    <p class="hintx">التصويت يبدأ من جديد كل سبت تلقائيًا.</p><button class="btn g" type="button" data-act="resetvote">صفّر تصويت هالأسبوع</button></div>`,
};
function render() {
  $("atabs").innerHTML = TABS.map(([k, l]) => `<button type="button" role="tab" aria-pressed="${k === tab}" data-tab="${k}">${l}</button>`).join("");
  $("pane").innerHTML = P[tab]();
  if (tab === "fans") loadFans();
  if (tab === "news") loadNews();
}
$("atabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; render(); } });

/* ---------- edits ---------- */
$("pane").addEventListener("input", (e) => { const el = e.target;
  const mb = el.closest("[data-m]");
  if (mb && el.dataset.f) { D.members[mb.dataset.m][el.dataset.f] = el.value; return mark(); }
  if (mb && el.dataset.cf) { D.members[mb.dataset.m].clips[+el.dataset.c][el.dataset.cf] = el.value; return mark(); }
  const row = el.closest("[data-i]");
  if (row && el.dataset.k) { const list = tab === "schedule" ? "schedule" : tab === "gallery" ? "gallery" : tab === "quotes" ? "quotes" : row.dataset.list;
    let v = el.value; if (el.dataset.k === "d") v = +v; D[list][+row.dataset.i][el.dataset.k] = v; return mark(); }
  if (el.id === "contact") { D.contact = el.value; return mark(); }
  if (el.id === "an_ar" || el.id === "an_en" || el.id === "an_link") { D.announce[el.id.slice(3)] = el.value; return mark(); }
  if (el.id === "vote") { D.vote = el.checked; return mark(); }
});
$("pane").addEventListener("change", (e) => { if (e.target.tagName === "SELECT") e.target.dispatchEvent(new Event("input", { bubbles: true })); });
$("pane").addEventListener("click", async (e) => { const b = e.target.closest("[data-act]"); if (!b) return; const a = b.dataset.act, i = +b.dataset.i;
  const mb = b.closest("[data-m]"), m = mb && D.members[mb.dataset.m];
  if (a === "photo") { const u = await upload(900); if (u) { m.photo = u; mark(); render(); } }
  if (a === "unphoto") { m.photo = ""; mark(); render(); }
  if (a === "hero") { const u = await upload(1400); if (u) { D.hero = u; mark(); render(); } }
  if (a === "unhero") { D.hero = ""; mark(); render(); }
  if (a === "addclip") { m.clips.push({ url: "", title: "" }); mark(); render(); }
  if (a === "delclip") { m.clips.splice(i, 1); mark(); render(); }
  if (a === "addsched") { D.schedule.push({ m: "osamah", d: 0, t: "22:00", title: "" }); mark(); render(); }
  if (a === "addquote") { D.quotes.push({ m: "osamah", text: "" }); mark(); render(); }
  if (a === "addspon") { D.sponsors.push({ name: "", logo: "", link: "" }); mark(); render(); }
  if (a === "addprod") { D.products.push({ name: "", price: "", img: "", link: "" }); mark(); render(); }
  if (a === "addphoto") { const u = await upload(1800); if (u) { const last = D.gallery.length ? D.gallery[D.gallery.length - 1].album || "" : ""; D.gallery.push({ url: u, cap: "", album: last }); mark(); render(); } }
  if (a === "logo") { const u = await upload(400); if (u) { D.sponsors[i].logo = u; mark(); render(); } }
  if (a === "pimg") { const u = await upload(900); if (u) { D.products[i].img = u; mark(); render(); } }
  if (a === "delrow") { D[b.dataset.list].splice(i, 1); mark(); render(); }
  if (a === "up" && i > 0) { const g = D.gallery; [g[i - 1], g[i]] = [g[i], g[i - 1]]; mark(); render(); }
  if (a === "down" && i < D.gallery.length - 1) { const g = D.gallery; [g[i + 1], g[i]] = [g[i], g[i + 1]]; mark(); render(); }
  if (a === "resetvote") { const r = await fetch("/api/vote", { method: "DELETE" }); toast(r.ok ? "انصفّر التصويت ✓" : "ما قدرنا نصفّره"); }
});

/* ---------- save ---------- */
$("save").onclick = async () => {
  const b = $("save"); b.disabled = true; $("status").textContent = "جاري الحفظ…";
  try { const r = await fetch("/api/save", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(D) });
    const j = await r.json(); if (!r.ok) throw new Error(j.error || r.status);
    D = Object.assign(blank(), j.state); dirty = false; $("status").textContent = "انحفظ ✓ وصار في الموقع"; render(); toast("انحفظ ✓"); }
  catch (e) { $("status").textContent = "ما انحفظ: " + e.message + (String(e.message) === "unauthorized" ? " (ادخل من جديد)" : ""); }
  b.disabled = false;
};
boot();

/* ---------- fans (ALVILLA ID) ---------- */
P.fans = () => `<div class="card"><h2>حسابات الجمهور</h2><p class="hint">ابحث بالاسم أو المعرّف أو اسم كيك. الإيقاف يطلّع الشخص من حسابه ويخفيه من الترتيب. كل عملية تنحفظ في السجل.</p>
  <div class="row"><input id="fq" placeholder="ابحث…" autocomplete="off"><button class="btn" type="button" id="fgo">بحث</button><button class="btn g" type="button" id="faud">السجل</button></div>
  <div id="flist" class="flist">…</div></div>`;
async function loadFans(q) {
  const box = $("flist"); if (!box) return;
  try { const r = await fetch("/api/admin/users?q=" + encodeURIComponent(q || ""), { credentials: "same-origin" }); const j = await r.json();
    if (j.error) { box.textContent = j.error === "db_not_ready" ? "قاعدة البيانات ما انربطت للحين." : "ما قدرنا نجيب الحسابات."; return; }
    box.innerHTML = j.users.length ? `<table class="ftable"><tr><th>الاسم</th><th>المعرّف</th><th>نقاط</th><th>سلسلة</th><th>أيام</th><th></th></tr>${j.users.map((u) => `<tr class="${u.banned ? "ban" : ""}"><td>${esc(u.nick)}${u.kick_name ? ` <small>(كيك: ${esc(u.kick_name)})</small>` : ""}</td><td dir="ltr"><a href="/fan/${esc(u.handle)}" target="_blank">${esc(u.handle)}</a></td><td>${u.total}</td><td>${u.streak}</td><td>${u.days}</td>
      <td><button class="btn g" type="button" data-fan="${u.banned ? "unban" : "ban"}" data-h="${esc(u.handle)}">${u.banned ? "رجّعه" : "أوقفه"}</button> <button class="btn g" type="button" data-fan="points" data-h="${esc(u.handle)}">نقاط ±</button></td></tr>`).join("")}</table>` : "ما فيه حسابات.";
  } catch (e) { box.textContent = "ما قدرنا نجيب الحسابات."; }
}
async function loadAudit() {
  const box = $("flist"); const r = await fetch("/api/admin/users?audit=1", { credentials: "same-origin" }); const j = await r.json();
  box.innerHTML = (j.audit || []).length ? `<table class="ftable"><tr><th>الوقت</th><th>العملية</th><th>الحساب</th><th>تفاصيل</th></tr>${j.audit.map((a) => `<tr><td dir="ltr">${esc(new Date(a.at).toLocaleString("en-GB"))}</td><td>${esc(a.action)}</td><td dir="ltr">${esc(a.target || "")}</td><td>${esc(a.data ? JSON.stringify(a.data) : "")}</td></tr>`).join("")}</table>` : "السجل فاضي.";
}
$("pane").addEventListener("click", async (e) => {
  if (e.target.id === "fgo") return loadFans($("fq").value);
  if (e.target.id === "faud") return loadAudit();
  const b = e.target.closest("[data-fan]"); if (!b) return;
  const body = { action: b.dataset.fan, handle: b.dataset.h };
  if (body.action === "points") { const n = prompt("كم نقطة؟ (بالسالب للخصم)"); if (!n) return; body.points = +n; body.note = prompt("السبب؟") || ""; }
  else if (!confirm(body.action === "ban" ? "توقف هذا الحساب؟" : "ترجّع هذا الحساب؟")) return;
  const r = await fetch("/api/admin/users", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), credentials: "same-origin" });
  const j = await r.json(); toast(j.ok ? "تم ✓" : "ما زبط: " + (j.error || "")); loadFans($("fq") && $("fq").value);
});
$("pane").addEventListener("keydown", (e) => { if (e.target.id === "fq" && e.key === "Enter") loadFans(e.target.value); });

/* ---------- news (أخبار الفلة) ---------- */
let NW = { items: [], edit: null };
const blankNews = () => ({ id: null, title: "", body: "", member: "", image: "", link: "", pinned: false });
P.news = () => { const e = NW.edit || blankNews();
  return `<div class="card"><h2>${e.id ? "عدّل الخبر" : "خبر جديد"}</h2><p class="hint">ينزل في قسم «أخبار الفلة» بالموقع على طول. المثبّت يطلع أول.</p>
  <label>العنوان</label><input id="nw_title" maxlength="120" value="${esc(e.title)}" placeholder="مثلاً: بث جماعي الليلة الساعة 10…">
  <label>التفاصيل (اختياري)</label><textarea id="nw_body" maxlength="2000" rows="4">${esc(e.body)}</textarea>
  <label>من مين؟</label><select id="nw_member"><option value="">الفلة (كلهم)</option>${MEM.map(([s, n]) => `<option value="${s}" ${s === e.member ? "selected" : ""}>${n}</option>`).join("")}</select>
  <label>رابط (اختياري، يبدأ بـ https)</label><input id="nw_link" dir="ltr" value="${esc(e.link)}" placeholder="https://kick.com/…">
  <label>صورة (اختياري)</label><div class="row">${e.image ? `<img src="${esc(e.image)}" alt="" style="height:60px;border-radius:6px">` : ""}<button class="btn g" type="button" id="nw_img">${e.image ? "غيّر الصورة" : "ارفع صورة"}</button>${e.image ? `<button class="btn g" type="button" id="nw_noimg">شيل الصورة</button>` : ""}</div>
  <label class="chk"><input type="checkbox" id="nw_pin" ${e.pinned ? "checked" : ""}> ثبّته فوق</label>
  <div class="row"><button class="btn" type="button" id="nw_save">${e.id ? "احفظ التعديل" : "انشر الخبر"}</button>${e.id ? `<button class="btn g" type="button" id="nw_cancel">إلغاء</button>` : ""}</div></div>
  <div class="card"><h2>الأخبار المنشورة</h2><div id="nw_list">…</div></div>`; };
function nwRead() { const e = NW.edit || blankNews(); return { ...e, title: $("nw_title").value, body: $("nw_body").value, member: $("nw_member").value, link: $("nw_link").value.trim(), pinned: $("nw_pin").checked }; }
async function loadNews() {
  const box = $("nw_list"); if (!box) return;
  try { const r = await fetch("/api/news?n=50&t=" + Date.now()); const j = await r.json(); NW.items = j.items || [];
    box.innerHTML = NW.items.length ? NW.items.map((n) => `<div class="row nwrow"><b>${n.pinned ? "[مثبّت] " : ""}${esc(n.title)}</b><small>${esc(new Date(n.created_at).toLocaleString("en-GB"))}</small>
      <button class="btn g" type="button" data-nwedit="${n.id}">عدّل</button><button class="del" type="button" data-nwdel="${n.id}">حذف</button></div>`).join("") : "ما فيه أخبار للحين.";
  } catch (e) { box.textContent = "ما قدرنا نجيب الأخبار."; }
}
$("pane").addEventListener("click", async (e) => {
  const id = e.target.id;
  if (id === "nw_img") { const u = await upload(1400); if (u) { NW.edit = { ...nwRead(), image: u }; render(); } return; }
  if (id === "nw_noimg") { NW.edit = { ...nwRead(), image: "" }; render(); return; }
  if (id === "nw_cancel") { NW.edit = null; render(); return; }
  if (id === "nw_save") {
    const body = nwRead(); if (body.title.trim().length < 2) { toast("اكتب عنوان للخبر"); return; }
    e.target.disabled = true;
    const r = await fetch("/api/news", { method: "POST", headers: { "content-type": "application/json" }, credentials: "same-origin", body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({})); e.target.disabled = false;
    if (j.ok) { toast(body.id ? "انحفظ التعديل ✓" : "انتشر الخبر ✓"); NW.edit = null; render(); } else toast("ما زبط: " + (j.error || r.status));
    return;
  }
  const ed = e.target.closest("[data-nwedit]");
  if (ed) { const n = NW.items.find((x) => String(x.id) === ed.dataset.nwedit); if (n) { NW.edit = { id: n.id, title: n.title, body: n.body, member: n.member || "", image: n.image || "", link: n.link || "", pinned: n.pinned }; render(); scrollTo(0, 0); } return; }
  const dl = e.target.closest("[data-nwdel]");
  if (dl) { if (!confirm("تحذف هالخبر؟ ما يرجع.")) return;
    const r = await fetch("/api/news", { method: "DELETE", headers: { "content-type": "application/json" }, credentials: "same-origin", body: JSON.stringify({ id: +dl.dataset.nwdel }) });
    const j = await r.json().catch(() => ({})); toast(j.ok ? "انحذف ✓" : "ما زبط"); loadNews(); }
});
}
