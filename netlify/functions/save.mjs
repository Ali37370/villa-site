// Saves everything the dashboard edits. Every field is checked and trimmed.
import { MEMBERS, isAdmin, deny, json, store } from "../lib/common.mjs";
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const url = (v) => { const u = str(v, 400); return /^https:\/\//.test(u) ? u : ""; };
const img = (v) => { const u = str(v, 300); return /^\/u\/[a-z0-9-]{6,40}$/.test(u) || /^\/img\/[a-z0-9_-]+\.jpg$/.test(u) ? u : ""; };
const arr = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []);
export default async (req) => {
  if (!isAdmin(req)) return deny();
  let b; try { b = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  const members = {};
  for (const m of MEMBERS) {
    const x = (b.members && b.members[m]) || {};
    members[m] = {
      bio_ar: str(x.bio_ar, 600), bio_en: str(x.bio_en, 600), photo: img(x.photo),
      clips: arr(x.clips, 12).map((c) => ({ url: url(c && c.url), title: str(c && c.title, 90) })).filter((c) => /^https:\/\/(www\.)?(kick\.com|youtube\.com|youtu\.be|tiktok\.com)\//.test(c.url)),
    };
  }
  const schedule = arr(b.schedule, 60).filter((s) => s && MEMBERS.includes(s.m) && Number.isInteger(s.d) && s.d >= 0 && s.d <= 6 && /^\d{2}:\d{2}$/.test(s.t))
    .map((s) => ({ m: s.m, d: s.d, t: s.t, title: str(s.title, 60) }));
  const gallery = arr(b.gallery, 80).map((g) => ({ url: img(g && g.url), cap: str(g && g.cap, 80), album: str(g && g.album, 30) })).filter((g) => g.url);
  const sponsors = arr(b.sponsors, 20).map((s) => ({ name: str(s && s.name, 40), logo: img(s && s.logo), link: url(s && s.link) })).filter((s) => s.name);
  const products = arr(b.products, 30).map((p) => ({ name: str(p && p.name, 50), price: str(p && p.price, 20), img: img(p && p.img), link: url(p && p.link) })).filter((p) => p.name);
  const quotes = arr(b.quotes, 60).map((q) => ({ m: MEMBERS.includes(q && q.m) ? q.m : "", text: str(q && q.text, 140) })).filter((q) => q.m && q.text);
  const a = b.announce || {};
  const state = {
    members, schedule, gallery, sponsors, products, quotes,
    announce: { ar: str(a.ar, 140), en: str(a.en, 140), link: url(a.link) },
    contact: str(b.contact, 120),
    hero: img(b.hero),
    vote: b.vote !== false,
    updated: new Date().toISOString(),
  };
  await store().setJSON("state", state);
  return json({ ok: true, state });
};
export const config = { path: "/api/save" };
