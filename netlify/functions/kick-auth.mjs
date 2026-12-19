// Sign in with Kick (OAuth 2.1 + PKCE), using its own Kick app (KICK_LOGIN_CLIENT_ID / KICK_LOGIN_CLIENT_SECRET). /api/auth/kick starts, /api/auth/kick/callback finishes.
// Links Kick to the current ALVILLA ID, or signs into the account that already has it, or makes a new one.
import { createHash, randomBytes, createHmac, timingSafeEqual } from "node:crypto";
import { rpc, dbReady, sid, newToken, hashToken, newRecovery, hashRecovery, sidCookie, readCookie, cleanNick, limit } from "../lib/auth.mjs";

const b64u = (b) => Buffer.from(b).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const KEY = () => createHash("sha256").update("villa-oauth:" + (process.env.KICK_LOGIN_CLIENT_SECRET || "")).digest();
const sign = (v) => v + "." + b64u(createHmac("sha256", KEY()).update(v).digest());
function unsign(t) { if (!t || !t.includes(".")) return null; const i = t.lastIndexOf("."), v = t.slice(0, i), m = t.slice(i + 1);
  const w = b64u(createHmac("sha256", KEY()).update(v).digest()); if (m.length !== w.length || !timingSafeEqual(Buffer.from(m), Buffer.from(w))) return null; return v; }
const back = (req, q) => new Response(null, { status: 302, headers: { location: new URL("/me" + (q ? "?" + q : ""), req.url).toString(), "set-cookie": "villa_oauth=; Path=/api/auth; Max-Age=0; HttpOnly; Secure; SameSite=Lax" } });

export default async (req, context) => {
  const u = new URL(req.url), id = (process.env.KICK_LOGIN_CLIENT_ID || "").trim(), secret = (process.env.KICK_LOGIN_CLIENT_SECRET || "").trim();
  if (!id || !secret || !dbReady()) return back(req, "kick=off");
  const redirect = new URL("/api/auth/kick/callback", req.url).toString();
  if (!u.pathname.endsWith("/callback")) {
    if (!(await limit(req, context, "kickstart", 30, 3600))) return back(req, "kick=limit");
    const verifier = b64u(randomBytes(48)), state = b64u(randomBytes(18));
    const challenge = b64u(createHash("sha256").update(verifier).digest());
    const q = new URLSearchParams({ response_type: "code", client_id: id, redirect_uri: redirect, scope: "user:read", code_challenge: challenge, code_challenge_method: "S256", state });
    return new Response(null, { status: 302, headers: { location: "https://id.kick.com/oauth/authorize?" + q,
      "set-cookie": `villa_oauth=${encodeURIComponent(sign(state + "~" + verifier + "~" + Date.now()))}; Path=/api/auth; Max-Age=600; HttpOnly; Secure; SameSite=Lax` } });
  }
  const raw = unsign(readCookie(req, "villa_oauth")); if (!raw) return back(req, "kick=expired");
  const [state, verifier, at] = raw.split("~");
  if (u.searchParams.get("state") !== state || Date.now() - +at > 600e3) return back(req, "kick=expired");
  const code = u.searchParams.get("code"); if (!code) return back(req, "kick=cancel");
  const tr = await fetch("https://id.kick.com/oauth/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code, client_id: id, client_secret: secret, redirect_uri: redirect, code_verifier: verifier }) });
  if (!tr.ok) return back(req, "kick=fail");
  const tok = await tr.json();
  const ur = await fetch("https://api.kick.com/public/v1/users", { headers: { authorization: "Bearer " + tok.access_token } });
  if (!ur.ok) return back(req, "kick=fail");
  const ud = await ur.json(), k = ud && ud.data && ud.data[0];
  if (!k || !k.user_id) return back(req, "kick=fail");
  // we only keep the Kick id and name; the Kick token is not stored
  fetch("https://id.kick.com/oauth/revoke?" + new URLSearchParams({ token: tok.access_token, token_hint_type: "access_token" }), { method: "POST" }).catch(() => {});
  const cur = sid(req), token = newToken(), rec = newRecovery();
  let nick = cleanNick(k.name).nick || ("fan" + String(k.user_id).slice(-5));
  const r = await rpc("villa_kick", { p_kick_id: k.user_id, p_kick_name: String(k.name || "").slice(0, 40), p_token_hash: hashToken(token), p_current: cur ? hashToken(cur) : null, p_recovery_hash: hashRecovery(rec), p_nick: nick });
  if (r.error) return back(req, "kick=" + r.error);
  const res = back(req, "kick=" + r.mode);
  res.headers.append("set-cookie", sidCookie(token));
  if (r.mode === "new") res.headers.append("set-cookie", `villa_rec=${rec}; Path=/me; Max-Age=600; Secure; SameSite=Lax`);
  return res;
};
export const config = { path: ["/api/auth/kick", "/api/auth/kick/callback"] };
