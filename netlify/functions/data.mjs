import { store, json } from "../lib/common.mjs";
export default async () => {
  const s = await store().get("state", { type: "json" });
  return json(s || { empty: true }, 200, { "cache-control": "public, max-age=0, must-revalidate", "netlify-cdn-cache-control": "public, s-maxage=20, stale-while-revalidate=60" });
};
export const config = { path: "/api/data" };
