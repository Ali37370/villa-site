// ALVILLA ID: sessions, database calls and request guards shared by the functions.
// The database secret key lives only in Netlify's SUPABASE_SECRET_KEY environment variable.
import { randomBytes } from "node:crypto";
import { sha, json, store, clientId } from "./common.mjs";

const URL_ = () => (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const KEY = () => (process.env.SUPABASE_SECRET_KEY || "").trim();
export const dbReady = () => !!(URL_() && KEY());

export async function rpc(fn, args = {}) {
  const k = KEY(), h = { apikey: k, "content-type": "application/json" };
  if (k.startsWith("eyJ")) h.authorization = "Bearer " + k; // older service_role keys are JWTs
  const r = await fetch(`${URL_()}/rest/v1/rpc/${fn}`, { method: "POST", headers: h, body: JSON.stringify(args) });
  const txt = await r.text();
  if (!r.ok) { const e = new Error("db_" + r.status); e.detail = txt.slice(0, 300); throw e; }
  return txt ? JSON.parse(txt) : null;
}

const b64u = (b) => Buffer.from(b).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const newToken = () => b64u(randomBytes(32));
export const hashToken = (t) => sha("villa-sid:" + t);
const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function newRecovery() { const b = randomBytes(16); let s = ""; for (let i = 0; i < 16; i++) s += A[b[i] % 32]; return s.match(/.{4}/g).join("-"); }
export const hashRecovery = (c) => sha("villa-rec:" + String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""));

function readCookie(req, name) {
  for (const part of (req.headers.get("cookie") || "").split(/;\s*/)) { const i = part.indexOf("="); if (i > 0 && part.slice(0, i) === name) return decodeURIComponent(part.slice(i + 1)); }
  return null;
}
export const sid = (req) => { const v = readCookie(req, "villa_sid"); return v && /^[A-Za-z0-9_-]{40,60}$/.test(v) ? v : null; };
export const sidHash = (req) => { const v = sid(req); return v ? hashToken(v) : null; };
export const sidCookie = (token) => `villa_sid=${token}; Path=/; Max-Age=${365 * 864e2}; HttpOnly; Secure; SameSite=Lax`;
export const clearSid = () => "villa_sid=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax";
export { readCookie };

/* POSTs must come from our own pages (with SameSite=Lax this stops cross-site form tricks) */
export function sameOrigin(req) {
  const o = req.headers.get("origin"); if (!o) return false;
  try { return new URL(o).host === new URL(req.url).host; } catch { return false; }
}

/* simple fixed-window rate limit kept in Blobs */
export async function limit(req, context, name, max, windowSec) {
  const s = store(), w = Math.floor(Date.now() / 1000 / windowSec), k = `rl/${name}/${w}/${clientId(req, context)}`;
  const n = (await s.get(k, { type: "json" })) || 0;
  if (n >= max) return false;
  await s.setJSON(k, n + 1);
  return true;
}

/* nicknames: 2–20 letters, digits, spaces, _ . - ; a short list of insults is refused */
const BAD = ["كلب", "حمار", "زق", "خرا", "منيوك", "شرموط", "قحب", "زب", "كس", "طيز", "لوطي", "عرص", "fuck", "shit", "bitch", "nigg", "porn", "sex"];
export function cleanNick(s) {
  const n = String(s || "").normalize("NFC").replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "").replace(/\s+/g, " ").trim();
  if (n.length < 2 || n.length > 20) return { error: "nick_len" };
  if (!/^[\p{L}\p{N} _.\-]+$/u.test(n)) return { error: "nick_chars" };
  const flat = n.toLowerCase().replace(/[\s_.\-]/g, "");
  if (BAD.some((w) => flat.includes(w))) return { error: "nick_bad" };
  return { nick: n };
}
export const noDb = () => json({ error: "db_not_ready" }, 503);
