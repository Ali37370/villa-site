"""Fetch every public clip for each villa member from Kick and write public/clips/seed.json."""
import json, time, urllib.parse, urllib.request

MEMBERS = ["osamah", "iikhd7", "turkikhalil", "osama3tq", "itssaad1"]
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
OUT = "public/clips/seed.json"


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

if all(out["members"][m] == old["members"].get(m) for m in MEMBERS):
    print("no change")
else:
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("written")
