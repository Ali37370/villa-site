// /api/me — ALVILLA ID: who am I, register, recover on a new device, edit, log out, bring phase-1 points over.
import { MEMBERS, json, store } from "../lib/common.mjs";
import { rpc, dbReady, noDb, newToken, hashToken, newRecovery, hashRecovery, sidHash, sidCookie, clearSid, sameOrigin, limit, cleanNick } from "../lib/auth.mjs";

const today = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
const PID = /^[a-z0-9]{16,40}$/i;

async function claim(token, pid) {
  if (!PID.test(pid || "")) return null;
  const s = store();
  const player = await s.get(`player/${pid}`, { type: "json" });
  const t = await s.get(`daily/${today()}/${pid}`, { type: "json" });
  if (!player && !t) return null;
  return rpc("villa_claim", { p_token_hash: hashToken(token), p_pid: pid, p_player: player, p_today: t });
}

export default async (req, context) => {
  const kick = !!(process.env.KICK_LOGIN_CLIENT_ID && process.env.KICK_LOGIN_CLIENT_SECRET);
  if (!dbReady()) return req.method === "GET" ? json({ me: null, off: true }) : noDb();
  const h = sidHash(req);
  if (req.method === "GET") {
    let me = null; try { me = h ? await rpc("villa_me", { p_token_hash: h }) : null; } catch { return json({ me: null, off: true }); }
    return json({ me, kick }, 200, !me && h ? { "set-cookie": clearSid() } : {});
  }
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!sameOrigin(req)) return json({ error: "origin" }, 403);
  let b = {}; try { b = await req.json(); } catch {}

  if (b.action === "register") {
    const n = cleanNick(b.nick); if (n.error) return json(n, 400);
    const fav = MEMBERS.includes(b.fav) ? b.fav : null;
    if (!(await limit(req, context, "register", 5, 86400))) return json({ error: "limit" }, 429);
    const token = newToken(), code = newRecovery();
    const me = await rpc("villa_new_user", { p_nick: n.nick, p_fav: fav, p_token_hash: hashToken(token), p_recovery_hash: hashRecovery(code) });
    let out = { me, recovery: code };
    const c = await claim(token, b.pid).catch(() => null);
    if (c && c.me) out.me = c.me, out.claimed = !!c.claimed;
    return json(out, 200, { "set-cookie": sidCookie(token) });
  }
  if (b.action === "recover") {
    if (!(await limit(req, context, "recover", 10, 3600))) return json({ error: "limit" }, 429);
    const token = newToken();
    const r = await rpc("villa_recover", { p_recovery_hash: hashRecovery(b.code), p_token_hash: hashToken(token) });
    if (r.error) return json(r, 400);
    return json(r, 200, { "set-cookie": sidCookie(token) });
  }
  if (!h) return json({ error: "no_session" }, 401);
  if (b.action === "update") {
    let nick = null; if (b.nick != null) { const n = cleanNick(b.nick); if (n.error) return json(n, 400); nick = n.nick; }
    const fav = MEMBERS.includes(b.fav) ? b.fav : null;
    if (!(await limit(req, context, "update", 20, 3600))) return json({ error: "limit" }, 429);
    const r = await rpc("villa_rename", { p_token_hash: h, p_nick: nick, p_fav: fav });
    return json(r, r.error === "no_session" ? 401 : r.error ? 400 : 200);
  }
  if (b.action === "claim") {
    if (!PID.test(b.pid || "")) return json({ error: "bad_pid" }, 400);
    const s = store();
    const player = await s.get(`player/${b.pid}`, { type: "json" }), t = await s.get(`daily/${today()}/${b.pid}`, { type: "json" });
    if (!player && !t) return json({ claimed: false });
    return json(await rpc("villa_claim", { p_token_hash: h, p_pid: b.pid, p_player: player, p_today: t }));
  }
  if (b.action === "team") {
    if (!MEMBERS.includes(b.team)) return json({ error: "bad_team" }, 400);
    if (!(await limit(req, context, "team", 10, 3600))) return json({ error: "limit" }, 429);
    const r = await rpc("villa_team", { p_token_hash: h, p_team: b.team });
    return json(r, r.error === "no_session" ? 401 : r.error ? 400 : 200);
  }
  if (b.action === "logout") { await rpc("villa_logout", { p_token_hash: h }); return json({ ok: true }, 200, { "set-cookie": clearSid() }); }
  return json({ error: "action" }, 400);
};
export const config = { path: "/api/me" };
