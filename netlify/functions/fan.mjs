// /api/fan?h=handle — a public ALVILLA ID profile (no private fields).
import { json } from "../lib/common.mjs";
import { rpc, dbReady, noDb } from "../lib/auth.mjs";
export default async (req) => {
  if (!dbReady()) return noDb();
  const h = new URL(req.url).searchParams.get("h") || "";
  if (!/^[a-z0-9]{6,12}$/.test(h)) return json({ error: "not_found" }, 404);
  const p = await rpc("villa_profile", { p_handle: h });
  if (!p) return json({ error: "not_found" }, 404);
  return json({ profile: p }, 200, { "netlify-cdn-cache-control": "public, s-maxage=60, stale-while-revalidate=60" });
};
export const config = { path: "/api/fan" };
