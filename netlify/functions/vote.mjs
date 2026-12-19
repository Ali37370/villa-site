// Weekly "star of the week" vote. Since ALVILLA ID: one vote per account per week.
// Votes cast before accounts existed (kept in Blobs per device) still count, and those devices can't vote twice this week.
import { MEMBERS, clientId, json, store, weekKey, isAdmin } from "../lib/common.mjs";
import { rpc, dbReady, sidHash, sameOrigin } from "../lib/auth.mjs";

async function counts(wk, legacy) {
  const out = { ...(legacy.counts || {}) };
  if (dbReady()) { const db = await rpc("villa_vote_counts", { p_week: wk }).catch(() => ({})); for (const [m, n] of Object.entries(db || {})) out[m] = (out[m] || 0) + n; }
  return out;
}
export default async (req, context) => {
  const wk = weekKey(), s = store(), k = "vote-" + wk;
  const legacy = (await s.get(k, { type: "json" })) || { counts: {}, voters: {} };
  const dev = clientId(req, context), h = sidHash(req);
  if (req.method === "DELETE") {
    if (!isAdmin(req)) return json({ error: "unauthorized" }, 401);
    await s.delete(k); return json({ ok: true });
  }
  let voted = legacy.voters[dev] || null;
  if (req.method === "POST") {
    if (!sameOrigin(req)) return json({ error: "origin" }, 403);
    let b = {}; try { b = await req.json(); } catch {}
    if (!MEMBERS.includes(b.m)) return json({ error: "bad_member" }, 400);
    if (!dbReady()) { // accounts unavailable: one vote per device, as before
      if (voted) return json({ error: "already", week: wk, counts: legacy.counts, voted }, 409);
      legacy.voters[dev] = b.m; legacy.counts[b.m] = (legacy.counts[b.m] || 0) + 1; await s.setJSON(k, legacy);
      return json({ week: wk, counts: legacy.counts, voted: b.m });
    }
    if (!h) return json({ error: "no_session" }, 401);
    if (voted) return json({ error: "already", week: wk, counts: await counts(wk, legacy), voted }, 409);
    const r = await rpc("villa_vote", { p_token_hash: h, p_week: wk, p_member: b.m });
    if (r.error) return json(r, 401);
    if (r.voted !== b.m) return json({ error: "already", week: wk, counts: await counts(wk, legacy), voted: r.voted }, 409);
    voted = r.voted;
  } else if (h && dbReady() && !voted) {
    const r = await rpc("villa_vote", { p_token_hash: h, p_week: wk, p_member: null }).catch(() => null);
    if (r && r.voted) voted = r.voted;
  }
  return json({ week: wk, counts: await counts(wk, legacy), voted });
};
export const config = { path: "/api/vote" };
