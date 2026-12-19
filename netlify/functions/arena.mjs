// /api/arena?p=day|week|month|all — the fans' league (top 100) and team standings for a period.
// Add &me=1 to also get the caller's own points and place (not cached).
import { json } from "../lib/common.mjs";
import { rpc, dbReady, noDb, sidHash } from "../lib/auth.mjs";
const P = ["day", "week", "month", "all"];
export default async (req) => {
  if (!dbReady()) return noDb();
  const u = new URL(req.url), p = P.includes(u.searchParams.get("p")) ? u.searchParams.get("p") : "week";
  const lim = Math.max(1, Math.min(100, +u.searchParams.get("n") || 100));
  const data = await rpc("villa_arena", { p_period: p, p_limit: lim });
  if (u.searchParams.get("me")) {
    const h = sidHash(req);
    data.me = h ? await rpc("villa_my_place", { p_token_hash: h, p_period: p }).catch(() => null) : null;
    return json(data);
  }
  return json(data, 200, { "netlify-cdn-cache-control": "public, s-maxage=30, stale-while-revalidate=60" });
};
export const config = { path: "/api/arena" };
