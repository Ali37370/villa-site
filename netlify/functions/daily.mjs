// تحدي الفلة اليومي: five "whose clip is this?" questions per day (Riyadh time), the same for everyone.
// The answers stay on the server; each player id can submit once a day, and one device/network at most 3 times.
import { MEMBERS, clientId, json, store } from "../lib/common.mjs";
import { rpc, dbReady, sidHash, sameOrigin } from "../lib/auth.mjs";

const Q = 5;
const dayOf = (ms) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 10);
const today = () => dayOf(Date.now());
const yesterday = () => dayOf(Date.now() - 864e5);

function rng(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h += 0x6d2b79f5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const okTitle = (s) => { s = String(s || ""); if (/https?:|\.[a-z]{2,}\//i.test(s)) return false; const ar = (s.match(/[\u0621-\u064A]/g) || []).filter((c) => c !== "ه").length; return ar >= 5 || /[a-z]{3,}\s+[a-z]{3,}/i.test(s); };

let cache = { day: null, qs: null };
async function questions(req) {
  const day = today();
  if (cache.day === day) return cache.qs;
  // the day's questions are saved once, so every server instance asks and scores the same five
  const saved = await store().get(`dailyq/${day}`, { type: "json" });
  if (saved && saved.length === Q) { cache = { day, qs: saved }; return saved; }
  const r = await fetch(new URL("/clips/top.json", req.url)); if (!r.ok) throw new Error("clips " + r.status);
  const d = await r.json(), rand = rng("villa-daily-" + day), used = new Set(), qs = [];
  const pools = {};
  for (const m of MEMBERS) pools[m] = (d.members[m] || []).slice().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 60)
    .filter((c) => c.thumb && /m3u8|mp4/.test(c.url || "") && okTitle(c.title));
  const have = MEMBERS.filter((m) => pools[m].length);
  for (let i = 0; i < Q * 4 && qs.length < Q; i++) {
    const m = have[Math.floor(rand() * have.length)], p = pools[m].filter((c) => !used.has(c.id));
    if (!p.length) continue;
    const c = p[Math.floor(rand() * p.length)]; used.add(c.id);
    qs.push({ id: c.id, title: c.title, thumb: c.thumb, url: c.url, dur: c.dur || 0, m });
  }
  if (qs.length === Q) await store().setJSON(`dailyq/${day}`, qs);
  cache = { day, qs };
  return qs;
}
const pub = (qs) => qs.map(({ m, ...q }) => q);
const cleanNick = (s) => String(s || "").replace(/[\u0000-\u001f<>"'`\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
const PID = /^[a-z0-9]{16,40}$/i;

export default async (req, context) => {
  const s = store(), day = today(), u = new URL(req.url);
  let qs; try { qs = await questions(req); } catch { return json({ error: "no_clips" }, 503); }
  if (qs.length < Q) return json({ error: "no_clips" }, 503);

  if (req.method === "GET") {
    const pid = u.searchParams.get("pid") || "", h = sidHash(req);
    const out = { day, qs: pub(qs), played: null, player: null, me: null };
    if (h && dbReady()) {
      const r = await rpc("villa_daily_get", { p_token_hash: h, p_day: day }).catch(() => null);
      if (r) { out.me = r.me; out.played = r.played; }
    }
    // phase-1 players who have not made an ALVILLA ID yet still see today's result
    if (!out.played && PID.test(pid)) {
      out.played = await s.get(`daily/${day}/${pid}`, { type: "json" });
      out.player = await s.get(`player/${pid}`, { type: "json" });
      if (out.played) out.legacy = true;
    }
    return json(out);
  }
  if (req.method !== "POST") return json({ error: "method" }, 405);

  if (!sameOrigin(req)) return json({ error: "origin" }, 403);
  let b = {}; try { b = await req.json(); } catch {}
  if (!dbReady()) return legacyPost(b, s, day, qs, req, context); // accounts unavailable: keep the phase-1 flow working
  const h = sidHash(req); if (!h) return json({ error: "no_session" }, 401);
  if (b.day && b.day !== day) return json({ error: "new_day", day }, 409);
  const ans = Array.isArray(b.answers) ? b.answers : [];
  if (ans.length !== Q || !ans.every((a) => MEMBERS.includes(a))) return json({ error: "bad_answers" }, 400);
  const ipk = `dailyip/${day}/${clientId(req, context)}`, n = (await s.get(ipk, { type: "json" })) || 0;
  if (n >= 4) return json({ error: "limit" }, 429);
  const r = await rpc("villa_daily", { p_token_hash: h, p_day: day, p_answers: ans, p_right: qs.map((q) => q.m) });
  if (r.error === "no_session") return json(r, 401);
  if (!r.error) await s.setJSON(ipk, n + 1);
  return json(r, r.error === "already" ? 409 : 200);
};
/* phase-1 flow (per-browser id in Blobs), used only while the account database is not reachable */
async function legacyPost(b, s, day, qs, req, context) {
  if (!PID.test(b.pid || "")) return json({ error: "bad_pid" }, 400);
  if (b.day && b.day !== day) return json({ error: "new_day", day }, 409);
  const ans = Array.isArray(b.answers) ? b.answers : [];
  if (ans.length !== Q || !ans.every((a) => MEMBERS.includes(a))) return json({ error: "bad_answers" }, 400);
  const k = `daily/${day}/${b.pid}`, prev = await s.get(k, { type: "json" });
  if (prev) return json({ error: "already", played: prev, player: await s.get(`player/${b.pid}`, { type: "json" }) }, 409);
  const ipk = `dailyip/${day}/${clientId(req, context)}`, n = (await s.get(ipk, { type: "json" })) || 0;
  if (n >= 3) return json({ error: "limit" }, 429);
  await s.setJSON(ipk, n + 1);
  const right = qs.map((q) => q.m), correct = ans.filter((a, i) => a === right[i]).length;
  const pl = (await s.get(`player/${b.pid}`, { type: "json" })) || { total: 0, streak: 0, best: 0, days: 0, lastDay: null };
  pl.streak = pl.lastDay === yesterday() ? pl.streak + 1 : 1;
  pl.lastDay = day; pl.days += 1;
  const bonus = Math.min(pl.streak - 1, 7) * 2;
  const points = correct * 10 + (correct === Q ? 10 : 0) + (correct ? bonus : 0);
  pl.total += points; pl.best = Math.max(pl.best, correct);
  const played = { day, answers: ans, right, correct, points, bonus, at: Date.now() };
  await s.setJSON(k, played);
  await s.setJSON(`player/${b.pid}`, pl);
  return json({ played, player: pl, legacy: true });
}
export const config = { path: "/api/daily" };
