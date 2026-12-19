// Dashboard: find fans, ban/unban, add or remove points (with a note), read the audit log.
import { isAdmin, deny, json } from "../lib/common.mjs";
import { rpc, dbReady, noDb, sameOrigin } from "../lib/auth.mjs";
import { randomUUID } from "node:crypto";
export default async (req) => {
  if (!isAdmin(req)) return deny();
  if (!dbReady()) return noDb();
  const u = new URL(req.url);
  if (req.method === "GET") {
    if (u.searchParams.get("audit")) return json({ audit: await rpc("villa_admin_audit", {}) });
    return json({ users: await rpc("villa_admin_users", { p_q: (u.searchParams.get("q") || "").slice(0, 40) }) });
  }
  if (req.method !== "POST" || !sameOrigin(req)) return json({ error: "method" }, 405);
  let b = {}; try { b = await req.json(); } catch {}
  if (!/^[a-z0-9]{6,12}$/.test(b.handle || "")) return json({ error: "bad_handle" }, 400);
  if (b.action === "ban" || b.action === "unban") return json(await rpc("villa_admin_ban", { p_handle: b.handle, p_banned: b.action === "ban", p_actor: "admin" }));
  if (b.action === "points") {
    const p = Math.trunc(Number(b.points)); if (!p || Math.abs(p) > 10000) return json({ error: "bad_points" }, 400);
    return json(await rpc("villa_admin_points", { p_handle: b.handle, p_points: p, p_note: String(b.note || "").slice(0, 120), p_actor: "admin", p_ref: randomUUID() }));
  }
  return json({ error: "action" }, 400);
};
export const config = { path: "/api/admin/users" };
