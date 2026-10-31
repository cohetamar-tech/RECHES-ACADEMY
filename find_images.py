# -*- coding: utf-8 -*-
import urllib.request, urllib.parse, json, sys, os

UA = {"User-Agent": "Mozilla/5.0 Student-Project"}

# Search for tapir images
url = "https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=tapirus+indicus&srnamespace=6&srlimit=30&format=json"
req = urllib.request.Request(url, headers=UA)
with urllib.request.urlopen(req, timeout=10) as r:
    data = json.loads(r.read().decode("utf-8"))

names = [item["title"].replace("File:", "") for item in data["query"]["search"]]

# Get image URLs for found files
results = []
for fn in names:
    url2 = ("https://commons.wikimedia.org/w/api.php?action=query&titles=File:"
            + urllib.parse.quote(fn)
            + "&prop=imageinfo&iiprop=url&iiurlwidth=800&format=json")
    req2 = urllib.request.Request(url2, headers=UA)
    try:
        with urllib.request.urlopen(req2, timeout=8) as r2:
            d = json.loads(r2.read().decode("utf-8"))
            for pid, page in d["query"]["pages"].items():
                if pid != "-1":
                    ii = page.get("imageinfo", [{}])
                    if ii:
                        thumb = ii[0].get("thumburl") or ii[0].get("url", "")
                        results.append((fn, thumb))
    except Exception as e:
        results.append((fn, f"ERR: {e}"))

out_path = r"c:\Users\inbal\Documents\Projects\image_urls.txt"
with open(out_path, "w", encoding="utf-8") as f:
    for fn, url in results:
        f.write(f"{fn}\n  -> {url}\n\n")

print(f"saved {len(results)} results to {out_path}")
