// Live status + followers for all four members, from Kick's official public API.
// Needs KICK_CLIENT_ID and KICK_CLIENT_SECRET in Netlify environment variables.
import { MEMBERS, json } from "../lib/common.mjs";
let token = null, expiresAt = 0;
async function getToken(id, secret) {
  if (token && Date.now() < expiresAt) return token;
  const r = await fetch("https://id.kick.com/oauth/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "client_credentials", client_id: id, client_secret: secret }),
  });
  if (!r.ok) throw new Error("token_" + r.status);
  const t = await r.json(); token = t.access_token; expiresAt = Date.now() + ((t.expires_in || 3600) - 120) * 1000;
  return token;
}
const cache = { "cache-control": "public, max-age=0, must-revalidate", "netlify-cdn-cache-control": "public, durable, s-maxage=45, stale-while-revalidate=30" };
export default async () => {
  const id = (process.env.KICK_CLIENT_ID || "").trim(), secret = (process.env.KICK_CLIENT_SECRET || "").trim();
  if (!id || !secret) return json({ error: "missing_secret" }, 200, cache);
  try {
    const q = MEMBERS.map((s) => "slug=" + encodeURIComponent(s)).join("&");
    const get = async () => fetch("https://api.kick.com/public/v1/channels?" + q, { headers: { authorization: "Bearer " + (await getToken(id, secret)), accept: "application/json" } });
    let r = await get();
    if (r.status === 401) { token = null; r = await get(); }
    if (!r.ok) return json({ error: "api_" + r.status }, 200, cache);
    const d = await r.json(), out = {};
    for (const ch of d.data || []) {
      const st = ch.stream || {}, slug = String(ch.slug || "").toLowerCase();
      out[slug] = {
        live: !!st.is_live, viewers: st.viewer_count || 0, title: ch.stream_title || "",
        category: (ch.category && ch.category.name) || "",
        followers: typeof ch.followers_count === "number" ? ch.followers_count : null,
        thumb: st.thumbnail || "",
      };
    }
    return json({ members: out, checked: new Date().toISOString() }, 200, cache);
  } catch (e) { return json({ error: String(e.message || "fetch_failed"), idHead: id.slice(0, 4), idLen: id.length, secretLen: secret.length }, 200, cache); }
};
export const config = { path: "/api/live" };
