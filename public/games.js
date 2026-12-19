/* ألعاب الفلة: puzzle, rock-paper-scissors, XO (vs computer, same phone, online). */
{
"use strict";
const V = window.VILLA;
const $ = (id) => document.getElementById(id);
const L = () => V.lang();
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };

const TX = {
  ar: { h:"ألعاب الفلة", p:"ثلاث ألعاب، واحدة منها تلعبها أونلاين مع ربعك.", tabs:["بازل","حجرة ورقة مقص","XO"],
    pz:"رتّب شعار العضو", pzP:"اضغط على القطعة اللي جنب الفراغ عشان تحركها، لين يرجع الشعار كامل.", pick:"اختار الشعار", size:"الحجم",
    moves:"حركة", sec:"ثانية", shuffle:"خلط جديد", best:"أحسن نتيجة", none:"ما فيه", won:(m,s)=>`خلصتها بـ ${m} حركة في ${s} ثانية`, newBest:"رقم قياسي جديد!",
    rps:"تحدى واحد من الفلة", rpsP:"أول واحد يوصل 3 يفوز. اختار خصمك وبعدها اختار حركتك.", vs:"ضد", you:"انت",
    r:"حجرة", p2:"ورقة", s:"مقص", beat:["حجرة…","ورقة…","مقص!"], winR:"فزت بالجولة", loseR:"خسرت الجولة", tieR:"تعادل",
    winG:(n,a,b)=>`فزت على ${n} ${a}–${b}`, loseG:(n,a,b)=>`${n} غلبك ${b}–${a}`, again:"العب مرة ثانية",
    xo:"XO", xoP:"العب ضد الكمبيوتر، أو مع واحد جنبك، أو أونلاين مع صديقك بكود.", modes:["ضد الكمبيوتر","على نفس الجوال","أونلاين"],
    turn:(n)=>`دور ${n}`, yourTurn:"دورك", theirTurn:(n)=>`ننتظر ${n}…`, xWins:(n)=>`${n} فاز!`, draw:"تعادل", cpu:"الكمبيوتر", round:"جولة ثانية",
    name:"اسمك (اختياري)", create:"سوّ غرفة", haveCode:"عندك كود؟", join:"ادخل", code:"كود الغرفة", copy:"انسخ الرابط", copied:"انسخ ✓",
    wa:"أرسله واتساب", waiting:"ننتظر صديقك يدخل…", leave:"اطلع من الغرفة", offline:"اللعب أونلاين يشتغل بعد ما ينرفع الموقع على نتلفاي.",
    full:"الغرفة فيها لاعبين.", gone:"الغرفة انتهت أو الكود غلط.", err:"صار خطأ، جرّب مرة ثانية.", score:"النتيجة", joinMsg:(c)=>`تعال العب معي XO في موقع قروب الفلة، الكود ${c}` },
  en: { h:"Villa games", p:"Three games, and one of them you can play online with a friend.", tabs:["Puzzle","Rock paper scissors","XO"],
    pz:"Rebuild the logo", pzP:"Tap a piece next to the gap to slide it, until the logo is whole again.", pick:"Pick a logo", size:"Size",
    moves:"moves", sec:"sec", shuffle:"New shuffle", best:"Best", none:"none", won:(m,s)=>`Solved in ${m} moves and ${s} seconds`, newBest:"New record!",
    rps:"Challenge a villa member", rpsP:"First to 3 wins. Pick your opponent, then your move.", vs:"vs", you:"You",
    r:"Rock", p2:"Paper", s:"Scissors", beat:["Rock…","Paper…","Scissors!"], winR:"You win the round", loseR:"You lose the round", tieR:"Tie",
    winG:(n,a,b)=>`You beat ${n} ${a}–${b}`, loseG:(n,a,b)=>`${n} beat you ${b}–${a}`, again:"Play again",
    xo:"XO", xoP:"Play the computer, a friend on the same phone, or a friend online with a code.", modes:["Vs computer","Same phone","Online"],
    turn:(n)=>`${n}'s turn`, yourTurn:"Your turn", theirTurn:(n)=>`Waiting for ${n}…`, xWins:(n)=>`${n} wins!`, draw:"Draw", cpu:"Computer", round:"Next round",
    name:"Your name (optional)", create:"Create room", haveCode:"Got a code?", join:"Join", code:"Room code", copy:"Copy link", copied:"Copied ✓",
    wa:"Send on WhatsApp", waiting:"Waiting for your friend to join…", leave:"Leave room", offline:"Online play works once the site is live on Netlify.",
    full:"This room already has two players.", gone:"The room has ended or the code is wrong.", err:"Something went wrong, try again.", score:"Score", joinMsg:(c)=>`Play XO with me on the Villa site, code ${c}` },
};
const t = (k) => TX[L()][k];

/* ---------- shell ---------- */
let tab = 0;
function shell() {
  $("gH").textContent = t("h"); $("gP").textContent = t("p");
  $("gtabs").innerHTML = t("tabs").map((x, i) => `<button type="button" role="tab" aria-selected="${i === tab}" data-g="${i}">${esc(x)}</button>`).join("");
  [PZ, RPS, XO].forEach((g, i) => { $("g" + i).hidden = i !== tab; });
  [PZ, RPS, XO][tab].render();
}
$("gtabs").addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; tab = +b.dataset.g; shell(); });
const pickRow = (cur, attr) => `<div class="gpick">${V.M.map((m) => `<button type="button" ${attr}="${m.id}" aria-pressed="${m.id === cur}" title="${esc(V.short(m))}"><img src="${V.logo(m)}" alt="" width="48" height="48"><span>${esc(V.short(m))}</span></button>`).join("")}</div>`;
function confetti(el) {
  const c = document.createElement("div"); c.className = "conf";
  c.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${["#e3262f", "#e6b65e", "#53fc18", "#f4efe6"][i % 4]};animation-delay:${Math.random() * .4}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join("");
  el.appendChild(c); setTimeout(() => c.remove(), 2200);
}

/* ---------- 1. sliding puzzle ---------- */
const PZ = {
  m: V.M[0].id, n: 3, tiles: [], moves: 0, t0: 0, done: false, timer: null,
  member() { return V.M.find((x) => x.id === this.m) || V.M[0]; },
  shuffle() {
    const n = this.n, N = n * n; let a = [...Array(N).keys()], blank = N - 1, prev = -1;
    for (let k = 0; k < (n === 3 ? 160 : 320); k++) {
      const r = Math.floor(blank / n), c = blank % n, opts = [];
      if (r > 0) opts.push(blank - n); if (r < n - 1) opts.push(blank + n); if (c > 0) opts.push(blank - 1); if (c < n - 1) opts.push(blank + 1);
      const o = opts.filter((x) => x !== prev); const j = o[Math.floor(Math.random() * o.length)];
      [a[blank], a[j]] = [a[j], a[blank]]; prev = blank; blank = j;
    }
    if (a.every((v, i) => v === i)) return this.shuffle();
    this.tiles = a; this.moves = 0; this.t0 = 0; this.done = false; clearInterval(this.timer); this.timer = null;
  },
  key() { return "villa_pz_" + this.m + "_" + this.n; },
  render() {
    if (!this.tiles.length) this.shuffle();
    const m = this.member(), best = store.get(this.key(), null);
    $("g0").innerHTML = `<div class="ghead"><div><h3>${t("pz")}</h3><p>${t("pzP")}</p></div></div>
      ${pickRow(this.m, "data-pz")}
      <div class="pzwrap"><div class="pzboard n${this.n}" id="pzb" role="grid" aria-label="${esc(t("pz"))}"></div>
      <aside class="pzside"><img class="pzref" src="${V.logo(m)}" alt="">
        <div class="gstat"><b class="ltr" id="pzm">${this.moves}</b><span>${t("moves")}</span></div>
        <div class="gstat"><b class="ltr" id="pzt">0</b><span>${t("sec")}</span></div>
        <div class="gstat"><b class="ltr">${best ? best.m + " / " + best.s + "s" : "—"}</b><span>${t("best")}</span></div>
        <div class="seg" role="group" aria-label="${t("size")}"><button type="button" data-n="3" aria-pressed="${this.n === 3}">3×3</button><button type="button" data-n="4" aria-pressed="${this.n === 4}">4×4</button></div>
        <button class="btn r" type="button" id="pzs">${t("shuffle")}</button></aside></div><p class="gmsg" id="pzmsg" aria-live="polite"></p>`;
    this.draw(); this.tick();
  },
  draw() {
    const n = this.n, m = this.member(), b = $("pzb"); if (!b) return;
    b.innerHTML = this.tiles.map((v, pos) => {
      if (v === n * n - 1 && !this.done) return "";
      const hr = Math.floor(v / n), hc = v % n, r = Math.floor(pos / n), c = pos % n;
      return `<button type="button" class="pzt" data-pos="${pos}" style="top:${r * 100 / n}%;left:${c * 100 / n}%;width:${100 / n}%;height:${100 / n}%;background-image:url(${V.logo(m)});background-size:${n * 100}% ${n * 100}%;background-position:${hc * 100 / (n - 1)}% ${hr * 100 / (n - 1)}%" aria-label="${v + 1}"></button>`;
    }).join("");
    b.classList.toggle("won", this.done);
  },
  tick() { const el = $("pzt"); if (el) el.textContent = this.t0 ? Math.round(((this.doneAt || Date.now()) - this.t0) / 1000) : 0; },
  move(pos) {
    if (this.done) return;
    const n = this.n, blank = this.tiles.indexOf(n * n - 1);
    const adj = Math.abs(pos - blank) === n || (Math.abs(pos - blank) === 1 && Math.floor(pos / n) === Math.floor(blank / n));
    if (!adj) return;
    if (!this.t0) { this.t0 = Date.now(); this.doneAt = 0; this.timer = setInterval(() => this.tick(), 500); }
    [this.tiles[pos], this.tiles[blank]] = [this.tiles[blank], this.tiles[pos]]; this.moves++;
    $("pzm").textContent = this.moves;
    if (this.tiles.every((v, i) => v === i)) {
      this.done = true; this.doneAt = Date.now(); clearInterval(this.timer); this.tick();
      const s = Math.round((this.doneAt - this.t0) / 1000), best = store.get(this.key(), null);
      const rec = !best || this.moves < best.m || (this.moves === best.m && s < best.s);
      if (rec) store.set(this.key(), { m: this.moves, s });
      $("pzmsg").textContent = t("won")(this.moves, s) + (rec ? " · " + t("newBest") : "");
      confetti($("g0"));
    }
    this.draw();
  },
};
$("g0").addEventListener("click", (e) => {
  const tl = e.target.closest(".pzt"); if (tl) return PZ.move(+tl.dataset.pos);
  const p = e.target.closest("[data-pz]"); if (p) { PZ.m = p.dataset.pz; PZ.shuffle(); return PZ.render(); }
  const n = e.target.closest("[data-n]"); if (n) { PZ.n = +n.dataset.n; PZ.shuffle(); return PZ.render(); }
  if (e.target.closest("#pzs")) { PZ.shuffle(); PZ.render(); }
});
$("g0").addEventListener("keydown", (e) => {
  if (!e.target.closest("#pzb")) return;
  const n = PZ.n, blank = PZ.tiles.indexOf(n * n - 1), r = Math.floor(blank / n), c = blank % n, rtl = L() === "ar";
  const map = { ArrowUp: r < n - 1 ? blank + n : -1, ArrowDown: r > 0 ? blank - n : -1, ArrowLeft: (rtl ? c > 0 : c < n - 1) ? blank + (rtl ? -1 : 1) : -1, ArrowRight: (rtl ? c < n - 1 : c > 0) ? blank + (rtl ? 1 : -1) : -1 };
  if (e.key in map) { e.preventDefault(); if (map[e.key] >= 0) { PZ.move(map[e.key]); const f = document.querySelector(".pzt"); if (f) f.focus(); } }
});

/* ---------- 2. rock paper scissors ---------- */
const ICON = {
  r: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 36c-2-9 3-18 12-21 6-2 12-1 17 2 7 4 10 12 8 20-2 9-10 15-19 15-9 0-16-6-18-16z" fill="#8e8698"/><path d="M20 30c3-6 9-9 15-8M26 44c5 2 11 1 15-3" stroke="#5f586a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 24c4-5 10-7 16-7" stroke="#c9c2d2" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  p: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 8h24l10 10v38H16z" fill="#f4efe6"/><path d="M40 8v10h10" fill="#d8d0c2"/><path d="M22 28h22M22 35h22M22 42h16" stroke="#b3aa9b" stroke-width="3" stroke-linecap="round"/></svg>`,
  s: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M27 34 52 10M37 34 12 10" stroke="#c9c2d2" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="46" r="9" fill="none" stroke="#e3262f" stroke-width="5"/><circle cx="42" cy="46" r="9" fill="none" stroke="#e3262f" stroke-width="5"/><circle cx="32" cy="33" r="3" fill="#e6b65e"/></svg>`,
};
const BEATS = { r: "s", p: "r", s: "p" };
const RPS = {
  m: V.M[1] ? V.M[1].id : V.M[0].id, me: 0, op: 0, hist: [], busy: false, last: null,
  member() { return V.M.find((x) => x.id === this.m) || V.M[0]; },
  reset() { this.me = 0; this.op = 0; this.hist = []; this.last = null; this.busy = false; },
  render() {
    const m = this.member(), over = this.me === 3 || this.op === 3, l = this.last;
    $("g1").innerHTML = `<div class="ghead"><div><h3>${t("rps")}</h3><p>${t("rpsP")}</p></div></div>
      ${pickRow(this.m, "data-rp")}
      <div class="arena">
        <div class="fighter"><div class="fav you">${esc(t("you")[0])}</div><b>${t("you")}</b><span class="big ltr">${this.me}</span><div class="hand" id="hY">${l ? ICON[l.y] : ""}</div></div>
        <div class="vsx">${t("vs")}<div class="beat" id="beat" aria-live="polite">${l ? esc(l.msg) : ""}</div><div class="dots">${this.hist.map((h) => `<i class="${h}"></i>`).join("")}</div></div>
        <div class="fighter"><img class="fav" src="${V.logo(m)}" alt=""><b>${esc(V.short(m))}</b><span class="big ltr">${this.op}</span><div class="hand" id="hO">${l ? ICON[l.o] : ""}</div></div>
      </div>
      ${over ? `<div class="gend"><p class="gmsg">${this.me === 3 ? t("winG")(esc(V.short(m)), this.me, this.op) : t("loseG")(esc(V.short(m)), this.me, this.op)}</p><button class="btn r" type="button" id="rpa">${t("again")}</button></div>`
        : `<div class="moves">${["r", "p", "s"].map((k) => `<button type="button" class="mv" data-mv="${k}" ${this.busy ? "disabled" : ""}>${ICON[k]}<span>${t(k === "p" ? "p2" : k)}</span></button>`).join("")}</div>`}`;
  },
  play(y) {
    if (this.busy || this.me === 3 || this.op === 3) return;
    this.busy = true; this.last = null; this.render();
    const o = ["r", "p", "s"][Math.floor(Math.random() * 3)], beat = $("beat"), hy = $("hY"), ho = $("hO");
    hy.innerHTML = ICON.r; ho.innerHTML = ICON.r; hy.classList.add("shake"); ho.classList.add("shake");
    let k = 0; beat.textContent = t("beat")[0];
    const step = setInterval(() => {
      k++;
      if (k < 3) { beat.textContent = t("beat")[k]; return; }
      clearInterval(step);
      const res = y === o ? "t" : BEATS[y] === o ? "w" : "l";
      if (res === "w") this.me++; else if (res === "l") this.op++;
      this.hist.push(res); this.last = { y, o, msg: res === "w" ? t("winR") : res === "l" ? t("loseR") : t("tieR") };
      this.busy = false; this.render();
      if (this.me === 3) confetti($("g1"));
    }, 420);
  },
};
$("g1").addEventListener("click", (e) => {
  const mv = e.target.closest("[data-mv]"); if (mv) return RPS.play(mv.dataset.mv);
  const p = e.target.closest("[data-rp]"); if (p && !RPS.busy) { RPS.m = p.dataset.rp; RPS.reset(); return RPS.render(); }
  if (e.target.closest("#rpa")) { RPS.reset(); RPS.render(); }
});

/* ---------- 3. XO ---------- */
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function xoResult(b) {
  for (const l of LINES) if (b[l[0]] !== "." && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) return { w: b[l[0]], line: l };
  return b.includes(".") ? null : { w: "D", line: null };
}
function minimax(b, me, turn, depth) {
  const r = xoResult(b);
  if (r) return r.w === "D" ? 0 : (r.w === me ? 10 - depth : depth - 10);
  const scores = [];
  for (let i = 0; i < 9; i++) if (b[i] === ".") scores.push(minimax(b.slice(0, i) + turn + b.slice(i + 1), me, turn === "X" ? "O" : "X", depth + 1));
  return turn === me ? Math.max(...scores) : Math.min(...scores);
}
function cpuMove(b) {
  const free = [...b].map((c, i) => (c === "." ? i : -1)).filter((i) => i >= 0);
  if (Math.random() < .18) return free[Math.floor(Math.random() * free.length)]; // leave a little room to win
  let best = -99, pick = free[0];
  for (const i of free) { const s = minimax(b.slice(0, i) + "O" + b.slice(i + 1), "O", "X", 1); if (s > best) { best = s; pick = i; } }
  return pick;
}
const markSvg = (c) => c === "X"
  ? `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="ink x" d="M24 24 76 76M76 24 24 76"/></svg>`
  : c === "O" ? `<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="ink o" cx="50" cy="50" r="27"/></svg>` : "";
const XO = {
  mode: 0, b: ".........", turn: "X", start: "X", w: null, line: null, score: { X: 0, O: 0, D: 0 },
  on: null, // online: { code, token, me, v, names, joined }
  name: store.get("villa_xo_name", ""), err: "", poll: null, lastV: 0,
  local() { this.b = "........."; this.turn = this.start; this.w = null; this.line = null; },
  names() {
    if (this.mode === 2 && this.on) return this.on.names;
    return this.mode === 0 ? { X: t("you"), O: t("cpu") } : { X: "X", O: "O" };
  },
  status() {
    const nm = this.names();
    if (this.w) return this.w === "D" ? t("draw") : t("xWins")(esc(nm[this.w] || this.w));
    if (this.mode === 2 && this.on) { if (!this.on.joined) return t("waiting"); return this.turn === this.on.me ? t("yourTurn") : t("theirTurn")(esc(nm[this.turn] || this.turn)); }
    if (this.mode === 0) return this.turn === "X" ? t("yourTurn") : t("theirTurn")(t("cpu"));
    return t("turn")(this.turn);
  },
  render() {
    const inRoom = this.mode === 2 && this.on, nm = this.names();
    let body;
    if (this.mode === 2 && !this.on) {
      body = `<div class="lobby"><label class="fld"><span>${t("name")}</span><input id="xon" maxlength="16" value="${esc(this.name)}" autocomplete="nickname"></label>
        <button class="btn r" type="button" id="xoc">${t("create")}</button>
        <div class="or">${t("haveCode")}</div>
        <div class="joinrow"><input id="xoj" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="${t("code")}" aria-label="${t("code")}" class="ltr"><button class="btn g" type="button" id="xojb">${t("join")}</button></div>
        <p class="gmsg err" id="xoe" aria-live="polite">${esc(this.err)}</p></div>`;
    } else {
      body = `${inRoom ? `<div class="room-bar"><div><span>${t("code")}</span><b class="ltr">${this.on.code}</b></div>
          <button class="btn g" type="button" id="xocp">${t("copy")}</button><a class="btn g" id="xowa" href="https://wa.me/?text=${encodeURIComponent(t("joinMsg")(this.on.code) + " " + this.link())}" target="_blank" rel="noopener">${t("wa")}</a>
          <button class="btn g" type="button" id="xolv">${t("leave")}</button></div>` : ""}
        <div class="xoboard${this.w ? " over" : ""}" id="xob" role="grid">${[...this.b].map((c, i) => `<button type="button" class="cell${this.line && this.line.includes(i) ? " hit" : ""}" data-i="${i}" aria-label="${i + 1}${c !== "." ? " " + c : ""}" ${c !== "." || this.w || !this.canPlay() ? "disabled" : ""}>${markSvg(c)}</button>`).join("")}</div>
        <p class="xost" aria-live="polite">${this.status()}</p>
        <div class="xoscore"><span><i class="x">X</i> ${esc(nm.X || "X")} <b class="ltr">${this.sc().X}</b></span><span>${t("draw")} <b class="ltr">${this.sc().D}</b></span><span><i class="o">O</i> ${esc(nm.O || "O")} <b class="ltr">${this.sc().O}</b></span></div>
        ${this.w ? `<div class="gend"><button class="btn r" type="button" id="xoa">${t("round")}</button></div>` : ""}`;
    }
    $("g2").innerHTML = `<div class="ghead"><div><h3>${t("xo")}</h3><p>${t("xoP")}</p></div></div>
      <div class="seg wide" role="group">${t("modes").map((x, i) => `<button type="button" data-mode="${i}" aria-pressed="${i === this.mode}">${esc(x)}</button>`).join("")}</div>${body}`;
  },
  sc() { return this.mode === 2 && this.on ? this.on.score : this.score; },
  canPlay() {
    if (this.mode === 2) return !!(this.on && this.on.joined && this.turn === this.on.me);
    if (this.mode === 0) return this.turn === "X";
    return true;
  },
  link() { return location.origin + location.pathname + "?xo=" + (this.on ? this.on.code : ""); },
  play(i) {
    if (this.w || this.b[i] !== "." || !this.canPlay()) return;
    if (this.mode === 2) return this.send({ act: "move", i });
    this.b = this.b.slice(0, i) + this.turn + this.b.slice(i + 1);
    this.after();
    if (this.mode === 0 && !this.w && this.turn === "O") setTimeout(() => { const j = cpuMove(this.b); this.b = this.b.slice(0, j) + "O" + this.b.slice(j + 1); this.after(); }, 450);
  },
  after() {
    const r = xoResult(this.b);
    if (r) { this.w = r.w; this.line = r.line; this.score[r.w]++; if (r.w === "X" || this.mode === 1) confetti($("g2")); }
    else this.turn = this.turn === "X" ? "O" : "X";
    this.render();
  },
  again() {
    if (this.mode === 2) return this.send({ act: "again" });
    this.start = this.start === "X" ? "O" : "X"; this.local(); this.render();
    if (this.mode === 0 && this.turn === "O") setTimeout(() => { const j = cpuMove(this.b); this.b = this.b.slice(0, j) + "O" + this.b.slice(j + 1); this.after(); }, 450);
  },
  apply(d) {
    if (!d || !d.code) return;
    const was = this.on ? this.on.v : 0;
    this.on = { code: d.code, token: (this.on && this.on.token) || d.token, me: d.me || (this.on && this.on.me), v: d.v, names: d.names, joined: d.joined, score: d.score };
    if (d.token) { this.on.token = d.token; ss.set("villa_xo_" + d.code, d.me + ":" + d.token); }
    this.b = d.b; this.turn = d.turn; this.line = d.line;
    const newWin = d.w && !this.w; this.w = d.w;
    if (d.v !== was) { this.render(); if (newWin && d.w === this.on.me) confetti($("g2")); }
  },
  async api(body) {
    const r = body ? await fetch("/api/xo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      : await fetch("/api/xo?code=" + this.on.code);
    let d = {}; try { d = await r.json(); } catch (e) { throw new Error("offline"); }
    if (!r.ok && !(r.status === 409 && d.code)) { const er = new Error(d.error || "err"); er.code = d.error; throw er; }
    return d;
  },
  async send(extra) {
    try { this.apply(await this.api({ ...extra, code: this.on.code, token: this.on.token })); } catch (e) { this.fail(e); }
  },
  fail(e) {
    this.err = e.code === "full" ? t("full") : e.code === "gone" ? t("gone") : e.message === "offline" || e instanceof TypeError ? t("offline") : t("err");
    if (e.code === "gone") this.leave(true); else this.render();
  },
  async create() {
    this.err = ""; this.name = ($("xon") && $("xon").value.trim()) || this.name; store.set("villa_xo_name", this.name);
    try { const d = await this.api({ act: "new", name: this.name }); this.apply(d); this.score = { X: 0, O: 0, D: 0 }; this.startPoll(); history.replaceState(null, "", "?xo=" + d.code + location.hash); this.render(); }
    catch (e) { this.fail(e); }
  },
  async join(code) {
    this.err = ""; if ($("xon")) { this.name = $("xon").value.trim(); store.set("villa_xo_name", this.name); }
    if (!/^\d{4}$/.test(code)) { this.err = t("gone"); return this.render(); }
    const saved = ss.get("villa_xo_" + code), tok = saved ? saved.split(":")[1] : undefined;
    try { const d = await this.api({ act: "join", code, name: this.name, token: tok }); this.on = null; this.apply(d); this.startPoll(); this.render(); }
    catch (e) { this.fail(e); }
  },
  leave(keepErr) {
    clearInterval(this.poll); this.poll = null; this.on = null; this.local(); if (!keepErr) this.err = "";
    if (/[?&]xo=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
    this.render();
  },
  startPoll() {
    clearInterval(this.poll);
    this.poll = setInterval(async () => {
      if (!this.on || document.hidden) return;
      try { this.apply(await this.api(null)); } catch (e) { if (e.code === "gone") this.fail(e); }
    }, 1300);
  },
};
$("g2").addEventListener("click", (e) => {
  const c = e.target.closest(".cell"); if (c) return XO.play(+c.dataset.i);
  const md = e.target.closest("[data-mode]");
  if (md) { const m = +md.dataset.mode; if (m !== XO.mode) { if (XO.on) XO.leave(); XO.mode = m; XO.score = { X: 0, O: 0, D: 0 }; XO.start = "X"; XO.local(); XO.err = ""; XO.render(); } return; }
  if (e.target.closest("#xoa")) return XO.again();
  if (e.target.closest("#xoc")) return XO.create();
  if (e.target.closest("#xojb")) return XO.join(($("xoj").value || "").trim());
  if (e.target.closest("#xolv")) return XO.leave();
  const cp = e.target.closest("#xocp");
  if (cp) { const done = () => { cp.textContent = t("copied"); setTimeout(() => { cp.textContent = t("copy"); }, 1600); };
    try { navigator.clipboard.writeText(XO.link()).then(done, done); } catch (er) { done(); } }
});
$("g2").addEventListener("keydown", (e) => { if (e.target.id === "xoj" && e.key === "Enter") XO.join(e.target.value.trim()); });

/* open a shared link: ?xo=1234 */
const qx = new URLSearchParams(location.search).get("xo");
if (qx && /^\d{4}$/.test(qx)) { tab = 2; XO.mode = 2; setTimeout(() => { const sec = $("games"); if (sec && !location.hash) sec.scrollIntoView(); XO.join(qx); }, 300); }

window.addEventListener("villa:lang", shell);
shell();
}
