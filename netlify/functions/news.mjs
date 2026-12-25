// /api/news — "أخبار الفلة". Anyone can read; only the dashboard (admin cookie) can add, edit or delete.
import { isAdmin, deny, json, MEMBERS } from "../lib/common.mjs";
import { rpc, dbReady, noDb, sameOrigin } from "../lib/auth.mjs";

const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n);
export default async (req) => {
  if (!dbReady()) return noDb();
  const u = new URL(req.url);
  if (req.method === "GET") {
    const before = +u.searchParams.get("before") || null, lim = Math.max(1, Math.min(50, +u.searchParams.get("n") || 20));
    const d = await rpc("villa_news_list", { p_limit: lim, p_before: before });
    return json(d, 200, { "netlify-cdn-cache-control": "public, s-maxage=20, stale-while-revalidate=60" });
  }
  if (!isAdmin(req)) return deny();
  if (!sameOrigin(req)) return json({ error: "origin" }, 403);
  let b = {}; try { b = await req.json(); } catch {}
  if (req.method === "DELETE") {
    const id = Math.trunc(+b.id); if (!id) return json({ error: "bad_id" }, 400);
    return json(await rpc("villa_admin_news_delete", { p_id: id, p_actor: "admin" }));
  }
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const title = clean(b.title, 120), body = clean(b.body, 2000);
  if (title.length < 2) return json({ error: "title" }, 400);
  const image = /^\/u\/[A-Za-z0-9_-]{6,40}$/.test(b.image || "") ? b.image : null;
  let link = null; try { if (b.link) { const l = new URL(String(b.link).trim()); if (l.protocol === "https:") link = l.toString().slice(0, 500); } } catch {}
  const r = await rpc("villa_admin_news_save", { p_id: Math.trunc(+b.id) || null, p_title: title, p_body: body, p_member: MEMBERS.includes(b.member) ? b.member : null,
    p_image: image, p_link: link, p_pinned: !!b.pinned, p_actor: "admin" });
  return json(r, r.error ? 400 : 200);
};
export const config = { path: "/api/news" };
