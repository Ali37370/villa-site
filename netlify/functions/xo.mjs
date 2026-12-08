// Online XO (tic-tac-toe) rooms. Two players share a 4-digit code; the page polls GET for changes.
import { getStore } from "@netlify/blobs";
import { randomBytes } from "node:crypto";
import { json } from "../lib/common.mjs";

const rooms = () => getStore({ name: "villa-xo", consistency: "strong" });
const TTL = 1000 * 60 * 60 * 3; // a room lives 3 hours after its last move
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function result(b) {
  for (const l of LINES) if (b[l[0]] !== "." && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) return { w: b[l[0]], line: l };
  return b.includes(".") ? null : { w: "D", line: null };
}
const nick = (s) => String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 16);
const pub = (r, code) => ({ code, b: r.b, turn: r.turn, w: r.w, line: r.line, v: r.v, names: r.names, score: r.score, joined: !!r.tok.O, start: r.start });

export default async (req) => {
  const s = rooms();
  if (req.method === "GET") {
    const code = new URL(req.url).searchParams.get("code") || "";
    if (!/^\d{4}$/.test(code)) return json({ error: "bad_code" }, 400);
    const r = await s.get(code, { type: "json" });
    if (!r || Date.now() - r.ts > TTL) return json({ error: "gone" }, 404);
    return json(pub(r, code));
  }
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b = {}; try { b = await req.json(); } catch {}

  if (b.act === "new") {
    let code = "";
    for (let i = 0; i < 12; i++) {
      const c = String(1000 + (randomBytes(2).readUInt16BE(0) % 9000));
      const old = await s.get(c, { type: "json" });
      if (!old || Date.now() - old.ts > TTL) { code = c; break; }
    }
    if (!code) return json({ error: "busy" }, 503);
    const tok = randomBytes(12).toString("hex");
    const r = { b: ".........", turn: "X", start: "X", w: null, line: null, v: 1, ts: Date.now(),
      tok: { X: tok, O: null }, names: { X: nick(b.name) || "X", O: "" }, score: { X: 0, O: 0, D: 0 } };
    await s.setJSON(code, r);
    return json({ ...pub(r, code), me: "X", token: tok });
  }

  const code = String(b.code || "");
  if (!/^\d{4}$/.test(code)) return json({ error: "bad_code" }, 400);
  const r = await s.get(code, { type: "json" });
  if (!r || Date.now() - r.ts > TTL) return json({ error: "gone" }, 404);

  if (b.act === "join") {
    if (b.token && (b.token === r.tok.X || b.token === r.tok.O)) return json({ ...pub(r, code), me: b.token === r.tok.X ? "X" : "O", token: b.token });
    if (r.tok.O) return json({ error: "full" }, 409);
    r.tok.O = randomBytes(12).toString("hex"); r.names.O = nick(b.name) || "O"; r.v++; r.ts = Date.now();
    await s.setJSON(code, r);
    return json({ ...pub(r, code), me: "O", token: r.tok.O });
  }

  const me = b.token && b.token === r.tok.X ? "X" : b.token && b.token === r.tok.O ? "O" : null;
  if (!me) return json({ error: "not_player" }, 403);

  if (b.act === "move") {
    const i = Number(b.i);
    if (!r.tok.O) return json({ error: "wait" }, 409);
    if (r.w || r.turn !== me || !Number.isInteger(i) || i < 0 || i > 8 || r.b[i] !== ".") return json({ error: "bad_move", ...pub(r, code) }, 409);
    r.b = r.b.slice(0, i) + me + r.b.slice(i + 1);
    const res = result(r.b);
    if (res) { r.w = res.w; r.line = res.line; r.score[res.w]++; } else r.turn = me === "X" ? "O" : "X";
    r.v++; r.ts = Date.now();
    await s.setJSON(code, r);
    return json({ ...pub(r, code), me });
  }
  if (b.act === "again") {
    if (!r.w) return json({ ...pub(r, code), me });
    r.start = r.start === "X" ? "O" : "X";
    r.b = "........."; r.turn = r.start; r.w = null; r.line = null; r.v++; r.ts = Date.now();
    await s.setJSON(code, r);
    return json({ ...pub(r, code), me });
  }
  return json({ error: "bad_act" }, 400);
};
export const config = { path: "/api/xo" };
