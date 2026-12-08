// Top clips per member. Tries Kick, keeps a 6-hour cache, and falls back to the
// copy shipped with the site (public/clips/seed.json) when Kick refuses.
import { MEMBERS, json, store } from "../lib/common.mjs";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const slim = (c) => ({ id: c.id, title: String(c.title || "").slice(0, 90), thumb: c.thumbnail_url, url: c.video_url || c.clip_url, views: c.views || c.view_count || 0, dur: c.duration || 0, at: (c.created_at || "").slice(0, 10) });
export default async (req) => {
  const s = store();
  const cached = await s.get("clips", { type: "json" });
  if (cached && Date.now() - cached.t < 6 * 3600 * 1000) return json(cached, 200, { "netlify-cdn-cache-control": "public, s-maxage=600" });
  const out = { t: Date.now(), members: {} };
  let any = false;
  await Promise.all(MEMBERS.map(async (m) => {
    try {
      const r = await fetch(`https://kick.com/api/v2/channels/${m}/clips?sort=view&time=all`, { headers: { "user-agent": UA, accept: "application/json", referer: "https://kick.com/" + m } });
      if (!r.ok) return;
      const d = await r.json();
      out.members[m] = (d.clips || []).filter((c) => c.privacy !== "private").slice(0, 8).map(slim); any = true;
    } catch {}
  }));
  if (any) { await s.setJSON("clips", out); return json(out); }
  if (cached) return json(cached);
  try {
    const seed = await (await fetch(new URL("/clips/seed.json", req.url))).json();
    return json(seed);
  } catch { return json({ members: {} }); }
};
export const config = { path: "/api/clips" };
