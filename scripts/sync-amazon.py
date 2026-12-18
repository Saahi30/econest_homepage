#!/usr/bin/env python3
"""Refresh src/data/catalog.json from the live Amazon.com listings.

Usage:  python3 scripts/sync-amazon.py [--cache DIR]

Starts from a few known Econest ASINs, follows Amazon's own variation maps to
find every sibling listing, keeps only listings branded Econest, and writes
price / size / colour / photos / specs per listing. Requires `curl`.
Pages are cached in DIR (default .cache/amazon) so re-runs are cheap; delete
the cache to force fresh prices.
"""
import argparse, html, json, os, re, subprocess, sys, time
from datetime import date

SEEDS = ["B0G6SXLF7P", "B0DZPF8NQ3", "B0GK1LPLTT", "B0F3TZJ2XM", "B0GKXZX7FD", "B0F3V1733N"]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "data", "catalog.json")

ap = argparse.ArgumentParser()
ap.add_argument("--cache", default=os.path.join(ROOT, ".cache", "amazon"))
args = ap.parse_args()
os.makedirs(args.cache, exist_ok=True)
JAR = os.path.join(args.cache, "cookies.txt")


def curl(url, out=None, extra=()):
    cmd = ["curl", "-s", "-L", "-A", UA, "-H", "Accept-Language: en-US,en;q=0.9", "-b", JAR, "-c", JAR, *extra]
    cmd += ["-o", out, url] if out else [url]
    return subprocess.run(cmd, capture_output=out is None, text=True)


def us_session():
    """Amazon localises price/currency by IP; pin delivery to a US zip so prices are USD."""
    if os.path.exists(JAR) and "i18n-prefs" in open(JAR).read():
        return
    curl("https://www.amazon.com/", out=os.devnull)
    curl("https://www.amazon.com/gp/delivery/ajax/address-change.html", out=os.devnull, extra=[
        "-H", "Content-Type: application/x-www-form-urlencoded",
        "--data", "locationType=LOCATION_INPUT&zipCode=10001&storeContext=generic&deviceType=web&pageType=Detail&actionSource=glow"])


def page(asin):
    p = os.path.join(args.cache, f"{asin}.html")
    if not os.path.exists(p) or os.path.getsize(p) < 100_000:
        curl(f"https://www.amazon.com/dp/{asin}", out=p)
        time.sleep(1.0)
    return open(p, errors="ignore").read()


def text(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).strip()


def parse(asin, t):
    d = {"asin": asin}
    m = re.search(r'id="productTitle"[^>]*>(.*?)</span>', t, re.S)
    d["title"] = text(m.group(1)) if m else ""
    m = re.search(r'id="bylineInfo"[^>]*>(.*?)</a>', t, re.S)
    d["brand"] = text(m.group(1)) if m else ""
    i = t.find('id="corePrice_feature_div"')
    prices = re.findall(r'class="a-offscreen">\$([\d.,]+)<', t[i:i + 3500]) if i >= 0 else []
    d["price"] = float(prices[0].replace(",", "")) if prices else None  # None => not purchasable
    m = re.search(r"'colorImages': \{ 'initial': A\.\$\.parseJSON\('(.*?)'\)\}", t, re.S)
    imgs = []
    if m:
        try:
            imgs = [x.get("hiRes") or x.get("large") for x in json.loads(m.group(1))]
        except ValueError:
            imgs = re.findall(r'"hiRes":"(https[^"]+)"', m.group(1))
    d["images"] = [re.search(r"/I/([^.]+)\.", u).group(1) for u in imgs if u]
    m = re.search(r'"dimensionValuesDisplayData"\s*:\s*(\{.*?\})\s*,\s*"', t, re.S)
    d["family"] = json.loads(m.group(1)) if m else {}
    m = re.search(r'id="acrPopover"[^>]*title="([\d.]+) out of', t)
    d["rating"] = float(m.group(1)) if m else None
    m = re.search(r'id="acrCustomerReviewText"[^>]*>\(?([\d,]+)', t)
    d["reviews"] = int(m.group(1).replace(",", "")) if m else None
    det = {}
    for k, v in re.findall(r'<th[^>]*class="[^"]*prodDetSectionEntry[^"]*"[^>]*>\s*(.*?)\s*</th>\s*<td[^>]*>\s*(.*?)\s*</td>', t, re.S):
        det[text(k)] = text(v)
    for k, v in re.findall(r'<td class="a-span3"><span class="a-size-base a-text-bold">(.*?)</span></td>\s*<td class="a-span9"><span class="a-size-base po-break-word">(.*?)</span>', t, re.S):
        det[text(k)] = text(v)
    d["details"] = det
    return d


COLOR = {"light grey": "Light Gray", "light gray": "Light Gray", "dark grey": "Dark Gray", "dark gray": "Dark Gray",
         "light-blue": "Light Blue", "sage green": "Sage", "bright white": "White"}


def norm_color(c):
    return COLOR.get(c.strip().lower(), c.strip())


def kind(title):
    t = title.lower()
    if "pillow" in t and "sheet" not in t:
        return "pillowcase-set"
    return "fitted-sheet" if "fitted" in t else "sheet-set"


def to_item(d):
    if not d["price"] or not d["images"] or asin_color_size(d) is None:
        return None
    color, size = asin_color_size(d)
    k, t, det = kind(d["title"]), d["title"], d["details"]
    if "pack of 4" in t.lower() and k == "fitted-sheet":
        return None  # odd multi-pack listing; not part of the standard range
    m = re.search(r"(\d{3,4})\s*(?:thread count|tc)\b", t, re.I)
    tc = int(m.group(1)) if m else (int(det["Thread Count"]) if det.get("Thread Count", "").isdigit() and int(det["Thread Count"]) >= 400 else None)
    item = {"asin": d["asin"], "type": k, "color": norm_color(color), "price": d["price"],
            "rating": d["rating"], "reviews": d["reviews"], "images": list(dict.fromkeys(d["images"]))[:9]}
    if k == "pillowcase-set":
        item["size"] = "King" if "king" in size.lower() else "Standard / Queen"
        item["pack"] = int(re.search(r"(\d+)", size.replace("Standard / Queen", "").replace("King", "")).group(1))
        item["dimensions"] = '20" x 40"' if item["size"] == "King" else '20" x 30"'
    else:
        item["size"] = size
        if det.get("Item Dimensions L x W") and k == "fitted-sheet":
            item["dimensions"] = det["Item Dimensions L x W"].replace('"L', '"').replace(' x ', ' x ').replace('"W', '"')
        if k == "fitted-sheet" and det.get("Fitted Sheet Pocket Depth"):
            item["pocket"] = det["Fitted Sheet Pocket Depth"].replace(" inches", '"')
    if k != "sheet-set":
        if tc not in (800, 1000):
            return None
        item["tc"] = tc
    if k == "sheet-set":
        n = det.get("Number of Pieces")
        item["pieces"] = int(n) if n and n.isdigit() else None
    return item


def asin_color_size(d):
    v = d["family"].get(d["asin"])
    return tuple(v) if v and len(v) == 2 else None  # Amazon lists [colour, size]


def main():
    us_session()
    seen, queue, found = set(), list(SEEDS), {}
    while queue and len(seen) < 400:
        a = queue.pop(0)
        if a in seen:
            continue
        seen.add(a)
        d = parse(a, page(a))
        print(f"{a} {d['brand'][:28]:28} {d['price']} {d['title'][:50]}", file=sys.stderr)
        if "econest" in d["brand"].lower():
            found[a] = d
            queue += [k for k in d["family"] if k not in seen]
    items = [i for i in (to_item(d) for d in found.values()) if i]
    order = {"sheet-set": 0, "fitted-sheet": 1, "pillowcase-set": 2}
    items.sort(key=lambda i: (order[i["type"]], i["size"], i["color"], i.get("tc", 0), i.get("pack", 0)))
    json.dump({"updated": date.today().isoformat(), "items": items}, open(OUT, "w"), separators=(",", ":"))
    print(f"wrote {len(items)} listings (of {len(found)} Econest pages) -> {OUT}", file=sys.stderr)


main()
