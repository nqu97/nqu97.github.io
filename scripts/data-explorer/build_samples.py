#!/usr/bin/env python3
"""Build the two sample files for sites/data-explorer.

kommuner.csv     - from sites/sql-playground/data.sql (SCB + Valmyndigheten). Written the way Swedish Excel saves CSV:
                   semicolon separated with decimal commas, to show the page's automatic detection.
stockholm-temperatur.csv - daily mean temperature 2014-2023 at Stockholm-Observatoriekullen (SMHI station 98210,
                   parameter 2, corrected archive). Comma separated with decimal points.
Run: python3 scripts/data-explorer/build_samples.py
"""
import csv, io, os, sqlite3, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "sites/data-explorer")

db = sqlite3.connect(":memory:")
db.executescript(open(os.path.join(ROOT, "sites/sql-playground/data.sql"), encoding="utf-8").read())
rows = db.execute("""
  SELECT k.namn, l.namn, k.folkmangd_2024, k.folkmangd_2014,
         ROUND(100.0 * (k.folkmangd_2024 - k.folkmangd_2014) / k.folkmangd_2014, 1),
         k.landareal_km2, ROUND(k.folkmangd_2024 / k.landareal_km2, 1),
         (SELECT procent_2026 FROM valresultat WHERE kommunkod = k.kommunkod AND parti = 'S'),
         (SELECT procent_2026 FROM valresultat WHERE kommunkod = k.kommunkod AND parti = 'M'),
         (SELECT procent_2026 FROM valresultat WHERE kommunkod = k.kommunkod AND parti = 'SD')
  FROM kommuner k JOIN lan l ON l.lanskod = k.lanskod ORDER BY k.kommunkod""").fetchall()
sv = lambda v: str(v).replace(".", ",") if isinstance(v, float) else v
with open(os.path.join(OUT, "kommuner.csv"), "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f, delimiter=";")
    w.writerow(["Kommun", "Län", "Folkmängd 2024", "Folkmängd 2014", "Förändring %", "Landareal km2", "Invånare per km2", "S 2026 %", "M 2026 %", "SD 2026 %"])
    for r in rows:
        w.writerow([sv(v) for v in r])

url = "https://opendata-download-metobs.smhi.se/api/version/1.0/parameter/2/station/98210/period/corrected-archive/data.csv"
text = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "nqu97-site-build (static data export)"}), timeout=120).read().decode("utf-8-sig")
n = 0
with open(os.path.join(OUT, "stockholm-temperatur.csv"), "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    w.writerow(["datum", "medeltemperatur_c"])
    for line in text.splitlines():
        p = line.split(";")
        if len(p) >= 4 and p[2][:4].isdigit() and "2014-01-01" <= p[2] <= "2023-12-31":
            w.writerow([p[2], p[3]]); n += 1
print(f"kommuner.csv: {len(rows)} rows, stockholm-temperatur.csv: {n} rows")
