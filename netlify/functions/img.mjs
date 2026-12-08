import { images } from "../lib/common.mjs";
export default async (req, context) => {
  const key = context.params && context.params.key;
  if (!key || !/^[a-z0-9-]{6,40}$/.test(key)) return new Response("Not found", { status: 404 });
  const r = await images().getWithMetadata(key, { type: "arrayBuffer" });
  if (!r) return new Response("Not found", { status: 404 });
  return new Response(r.data, { headers: { "content-type": (r.metadata && r.metadata.type) || "image/jpeg", "cache-control": "public, max-age=31536000, immutable" } });
};
export const config = { path: "/u/:key" };
