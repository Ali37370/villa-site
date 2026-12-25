{
"use strict";
/* أخبار الفلة: announcements written from the dashboard */
const V = window.VILLA; if (!V) throw new Error("VILLA missing");
const $ = (id) => document.getElementById(id);
const esc = V.esc;
const L = {
  ar: { h: "أخبار الفلة", p: "آخر الأخبار والإعلانات من الشباب.", villa: "الفلة", pinned: "مثبّت", all: "كل الأخبار", less: "أقل", more: "أخبار أقدم", open: "افتح الرابط", clip: "شوف الكليب", now: "الحين",
    ago: (n, u, k) => n === 1 ? `قبل ${u}` : n === 2 ? `قبل ${{ m: "دقيقتين", h: "ساعتين", d: "يومين" }[k]}` : `قبل ${n} ${u}`, u: { m: ["دقيقة", "دقايق"], h: ["ساعة", "ساعات"], d: ["يوم", "أيام"] } },
  en: { h: "Villa news", p: "The latest news and announcements from the guys.", villa: "The Villa", pinned: "Pinned", all: "All news", less: "Fewer", more: "Older news", open: "Open link", clip: "Watch the clip", now: "just now",
    ago: (n, u) => `${n} ${u} ago`, u: { m: ["min", "mins"], h: ["hour", "hours"], d: ["day", "days"] } },
};
const t = (k) => L[V.lang()][k];
const bySlug = (s) => V.M.find((m) => m.slug === s);
const N = { items: [], latest: null, open: false, done: false, loaded: false };

function when(iso) {
  const s = (Date.now() - new Date(iso)) / 1000, U = t("u");
  if (s < 60) return t("now");
  const [n, k] = s < 3600 ? [Math.floor(s / 60), "m"] : s < 86400 ? [Math.floor(s / 3600), "h"] : s < 86400 * 14 ? [Math.floor(s / 86400), "d"] : [0, ""];
  if (!k) return new Date(iso).toLocaleDateString(V.lang() === "ar" ? "ar-SA-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  return t("ago")(n, U[k][n === 1 || (V.lang() === "ar" && n > 10) ? 0 : 1], k);
}
function card(n) {
  const m = bySlug(n.member), kick = n.link && /(^|\.)kick\.com\//.test(n.link.replace(/^https:\/\//, "")) && /clip/.test(n.link);
  return `<article class="ncard${n.pinned ? " pin" : ""}">
    <header>${m ? `<img src="${V.logo(m)}" alt="" width="36" height="36"><b>${esc(V.short(m))}</b>` : `<i class="nvilla" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M5 19 20 6l15 13v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg></i><b>${esc(t("villa"))}</b>`}
      <time datetime="${esc(n.created_at)}">${esc(when(n.created_at))}</time>${n.pinned ? `<span class="npin">${esc(t("pinned"))}</span>` : ""}</header>
    <h3>${esc(n.title)}</h3>
    ${n.body ? `<p>${esc(n.body)}</p>` : ""}
    ${n.image ? `<img class="nimg" src="${esc(n.image)}" alt="" loading="lazy">` : ""}
    ${n.link ? `<a class="btn g" href="${esc(n.link)}" target="_blank" rel="noopener">${esc(kick ? t("clip") : t("open"))}</a>` : ""}
  </article>`;
}
function render() {
  const sec = $("news"); if (!sec) return;
  if (!N.loaded) return;
  if (!N.items.length) { sec.hidden = true; return; }
  sec.hidden = false;
  $("newsH").textContent = t("h"); $("newsP").textContent = t("p");
  const list = N.open ? N.items : N.items.slice(0, 3);
  $("newsList").innerHTML = list.map(card).join("");
  const more = $("newsMore");
  more.innerHTML = (N.items.length > 3 ? `<button class="btn g" type="button" data-nall>${esc(N.open ? t("less") : t("all"))}</button>` : "")
    + (N.open && !N.done ? `<button class="btn g" type="button" data-nmore>${esc(t("more"))}</button>` : "");
}
async function load(before) {
  try {
    const r = await fetch("/api/news?n=20" + (before ? "&before=" + before : "")); if (!r.ok) throw 0;
    const d = await r.json();
    N.items = before ? N.items.concat(d.items.filter((x) => !N.items.some((y) => y.id === x.id))) : d.items; N.latest = d.latest; N.done = d.items.length < 20; N.loaded = true;
  } catch (e) { N.loaded = true; }
  render(); dot();
}
/* a small dot on the nav link while there is news you haven't seen */
const seen = () => { try { return +localStorage.getItem("villa_news_seen") || 0; } catch (e) { return 0; } };
function dot() {
  document.querySelectorAll('a[href="#news"]').forEach((a) => a.classList.toggle("ndot", !!N.latest && N.latest > seen()));
}
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting) && N.latest) { try { localStorage.setItem("villa_news_seen", N.latest); } catch (e) {} dot(); } }, { threshold: .3 });
  const s = $("news"); if (s) io.observe(s);
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-nall]")) { N.open = !N.open; render(); return; }
  if (e.target.closest("[data-nmore]")) { const last = N.items.filter((x) => !x.pinned).pop(); if (last) load(last.id); }
});
addEventListener("villa:lang", () => { render(); dot(); });
load();
}
