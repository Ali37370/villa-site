import { adminCookie, checkPass, isAdmin, json, makeSession } from "../lib/common.mjs";
const tries = new Map();
export default async (req, context) => {
  if (req.method === "GET") return json({ admin: isAdmin(req), configured: (process.env.VILLA_ADMIN_PASS || "").length >= 6 });
  if (req.method === "DELETE") return json({ ok: true }, 200, { "set-cookie": adminCookie("", 0) });
  const ip = (context && context.ip) || "x", t = tries.get(ip) || { n: 0, at: 0 };
  if (t.n >= 8 && Date.now() - t.at < 10 * 60 * 1000) return json({ error: "slow_down" }, 429);
  let b = {}; try { b = await req.json(); } catch {}
  if (!checkPass(b.password)) { tries.set(ip, { n: t.n + 1, at: Date.now() }); return json({ error: "wrong" }, 401); }
  tries.delete(ip);
  const s = makeSession(); if (!s) return json({ error: "not_configured" }, 500);
  return json({ ok: true }, 200, { "set-cookie": adminCookie(s, 60 * 60 * 24 * 14) });
};
export const config = { path: "/api/login" };
