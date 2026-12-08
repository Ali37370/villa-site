// Weekly "star of the week" vote: one vote per device per week.
import { MEMBERS, clientId, json, store, weekKey, isAdmin } from "../lib/common.mjs";
export default async (req, context) => {
  const wk = weekKey(), s = store(), k = "vote-" + wk;
  const cur = (await s.get(k, { type: "json" })) || { counts: {}, voters: {} };
  const me = clientId(req, context);
  if (req.method === "DELETE") {
    if (!isAdmin(req)) return json({ error: "unauthorized" }, 401);
    await s.delete(k); return json({ ok: true });
  }
  if (req.method === "POST") {
    let b = {}; try { b = await req.json(); } catch {}
    if (!MEMBERS.includes(b.m)) return json({ error: "bad_member" }, 400);
    if (cur.voters[me]) return json({ error: "already", week: wk, counts: cur.counts, voted: cur.voters[me] }, 409);
    cur.voters[me] = b.m; cur.counts[b.m] = (cur.counts[b.m] || 0) + 1;
    await s.setJSON(k, cur);
  }
  return json({ week: wk, counts: cur.counts, voted: cur.voters[me] || null });
};
export const config = { path: "/api/vote" };
