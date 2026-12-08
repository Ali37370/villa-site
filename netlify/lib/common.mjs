import { getStore } from "@netlify/blobs";
import { createHmac, createHash, timingSafeEqual, randomBytes } from "node:crypto";

export const store = () => getStore({ name: "villa-data", consistency: "strong" });
export const images = () => getStore({ name: "villa-images", consistency: "strong" });

export const MEMBERS = ["osamah", "iikhd7", "turkikhalil", "osama3tq", "itssaad1"];

export const json = (obj, status = 200, headers = {}) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

const b64url = (b) => Buffer.from(b).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const sha = (s) => createHash("sha256").update(String(s)).digest("hex");

/* The admin password lives only in the VILLA_ADMIN_PASS environment variable. */
function key() {
  const p = process.env.VILLA_ADMIN_PASS || "";
  if (p.length < 6) return null;
  return createHash("sha256").update("villa-session:" + p).digest();
}
export function checkPass(pass) {
  const p = process.env.VILLA_ADMIN_PASS || "";
  if (p.length < 6) return false;
  const a = createHash("sha256").update(String(pass || "")).digest();
  const b = createHash("sha256").update(p).digest();
  return timingSafeEqual(a, b);
}
export function makeSession() {
  const k = key(); if (!k) return null;
  const body = b64url(JSON.stringify({ exp: Date.now() + 1000 * 60 * 60 * 24 * 14, n: b64url(randomBytes(8)) }));
  return body + "." + b64url(createHmac("sha256", k).update(body).digest());
}
function readCookie(req, name) {
  for (const part of (req.headers.get("cookie") || "").split(/;\s*/)) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i) === name) return decodeURIComponent(part.slice(i + 1));
  }
  return null;
}
export function isAdmin(req) {
  const k = key(); const t = readCookie(req, "villa_admin");
  if (!k || !t || !t.includes(".")) return false;
  const [body, mac] = t.split(".");
  const want = b64url(createHmac("sha256", k).update(body).digest());
  if (mac.length !== want.length || !timingSafeEqual(Buffer.from(mac), Buffer.from(want))) return false;
  try { return JSON.parse(Buffer.from(body.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString()).exp > Date.now(); }
  catch { return false; }
}
export const adminCookie = (v, age) => `villa_admin=${encodeURIComponent(v)}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;
export const deny = () => json({ error: "unauthorized" }, 401);

/* Week key (Saturday-based, Riyadh time) for the weekly vote */
export function weekKey(d = new Date()) {
  const r = new Date(d.getTime() + 3 * 3600 * 1000);
  const day = (r.getUTCDay() + 1) % 7; // Saturday = 0
  const start = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), r.getUTCDate() - day));
  return start.toISOString().slice(0, 10);
}
export const clientId = (req, context) =>
  sha((context && context.ip ? context.ip : req.headers.get("x-nf-client-connection-ip") || "") + "|" + (req.headers.get("user-agent") || "")).slice(0, 24);
