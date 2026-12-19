"""Fetch every public clip for each villa member from Kick and write public/clips/seed.json."""
import json, os, time, urllib.parse, urllib.request

MEMBERS = ["osamah", "iikhd7", "turkikhalil", "osama3tq", "itssaad1"]
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
OUT = "public/clips/seed.json"
TOP = "public/clips/top.json"


def get(url, slug):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json", "Referer": f"https://kick.com/{slug}"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def slim(c):
    return {
        "id": c["id"],
        "title": str(c.get("title") or "")[:90],
        "thumb": c.get("thumbnail_url"),
        "url": c.get("video_url") or c.get("clip_url"),
        "views": c.get("views") or c.get("view_count") or 0,
        "dur": c.get("duration") or 0,
        "at": (c.get("created_at") or "")[:10],
    }


def fetch_all(slug):
    clips, seen, cursor = [], set(), None
    for _ in range(200):
        q = {"sort": "view", "time": "all"}
        if cursor:
            q["cursor"] = cursor
        d = get(f"https://kick.com/api/v2/channels/{slug}/clips?" + urllib.parse.urlencode(q), slug)
        for c in d.get("clips") or []:
            if c.get("privacy") == "private" or c["id"] in seen:
                continue
            seen.add(c["id"])
            clips.append(slim(c))
        cursor = d.get("nextCursor")
        if not cursor or not d.get("clips"):
            break
        time.sleep(0.4)
    return clips


try:
    old = json.load(open(OUT, encoding="utf-8"))
except Exception:
    old = {"members": {}}

out = {"t": int(time.time() * 1000), "seed": True, "members": {}}
for m in MEMBERS:
    try:
        got = fetch_all(m)
        out["members"][m] = got if got else old["members"].get(m, [])
        print(m, len(got))
    except Exception as e:
        print(m, "failed", e)
        out["members"][m] = old["members"].get(m, [])

def write_top(full):
    """Small file the home page loads first: each member's most watched and newest clips, plus totals."""
    top = {"t": full.get("t"), "members": {}, "meta": {"counts": {}, "views": {}}}
    for m, cl in full["members"].items():
        byv = sorted(cl, key=lambda c: c.get("views", 0), reverse=True)[:60]
        new = sorted(cl, key=lambda c: c.get("at", ""), reverse=True)[:20]
        ids, pick = set(), []
        for c in byv + new:
            if c["id"] not in ids:
                ids.add(c["id"]); pick.append(c)
        top["members"][m] = pick
        top["meta"]["counts"][m] = len(cl)
        top["meta"]["views"][m] = sum(c.get("views", 0) for c in cl)
    json.dump(top, open(TOP, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


if all(out["members"][m] == old["members"].get(m) for m in MEMBERS):
    print("no change")
    if not os.path.exists(TOP):
        write_top(old)
else:
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    write_top(out)
    print("written")
