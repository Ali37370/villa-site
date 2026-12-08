import { images, isAdmin, deny, json } from "../lib/common.mjs";
import { randomUUID } from "node:crypto";
const TYPES = ["image/jpeg", "image/png", "image/webp"];
export default async (req) => {
  if (!isAdmin(req)) return deny();
  const type = (req.headers.get("content-type") || "").split(";")[0].trim();
  if (!TYPES.includes(type)) return json({ error: "bad_type" }, 415);
  const buf = await req.arrayBuffer();
  if (!buf.byteLength || buf.byteLength > 5 * 1024 * 1024) return json({ error: "too_big" }, 413);
  const key = Date.now().toString(36) + "-" + randomUUID().slice(0, 8);
  await images().set(key, buf, { metadata: { type } });
  return json({ ok: true, url: "/u/" + key });
};
export const config = { path: "/api/upload" };
