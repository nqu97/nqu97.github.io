#!/usr/bin/env python3
"""Build sites/search-index.json: the <title> and visible text of every site (HTML + UI strings in its scripts) for the hub's full-text search.
Run after adding or changing sites:  python3 scripts/build-search-index.py"""
import json, re, html, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / "sites"
sites = json.loads((root / "sites.json").read_text(encoding="utf-8"))
def text_of(path):
    s = path.read_text(encoding="utf-8", errors="ignore")
    s = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", s)
    s = re.sub(r"(?s)<[^>]+>", " ", s)
    return html.unescape(s)
def strings_of(path):
    s = path.read_text(encoding="utf-8", errors="ignore")
    out = []
    for m in re.finditer(r'"((?:[^"\\\n]|\\.){4,1500})"', s):
        t = re.sub(r"<[^>]+>", " ", m.group(1))
        if re.search(r"https?://|=>|\$\{|\bfunction\b|\\u", t): continue
        if re.search(r"[A-Za-zÅÄÖåäö]{3,} [A-Za-zÅÄÖåäö]", t) or re.search(r"[ÅÄÖåäö]", t) or re.fullmatch(r"[A-ZÅÄÖ][a-zåäö]{3,}", t):
            out.append(t)
    return out
index = []
for site in sites:
    d = root / site["slug"]
    if not d.is_dir(): continue
    parts = []
    for f in ["index.html", "en.html"]:
        if (d / f).exists(): parts.append(text_of(d / f))
    for f in sorted(d.glob("*.js")):
        if f.stat().st_size < 400_000 and f.name not in ("elements.js", "exo.js", "countries.js"): parts.extend(strings_of(f))
    words = re.sub(r"\s+", " ", " ".join(parts)).strip()
    m = re.search(r"(?is)<title>(.*?)</title>", (d / "index.html").read_text(encoding="utf-8", errors="ignore")) if (d / "index.html").exists() else None
    title = re.sub(r"\s+", " ", html.unescape(m.group(1))).strip() if m else site["title"]
    index.append({ "slug": site["slug"], "title": title, "text": words[:12000] })
(root / "search-index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(len(index), "sites,", (root / "search-index.json").stat().st_size // 1024, "kB")
