#!/usr/bin/env python3
"""Build static data for three sites (open data, fetched at build time):

  sites/price-then/kpi.js            SCB: KPI/levnadskostnadsindex per month since 1914 (July 1914 = 100), table KPILevindexM
  sites/population-pyramid/pop.js    SCB: population by age and sex 1860-2024 (BefolkningR1860N), 2025 (BefolkningR1860NCKM)
                                     and the projection 2026-2070 (BefolkprognRevNb, born in Sweden and abroad together)
  sites/weather-history/data.js      SMHI: monthly mean temperature for five long series, and daily mean temperature
                                     in Stockholm since 1859 (station 98210, continued by 98230)
Run: python3 scripts/sverige/build_sverige.py
"""
import csv, io, json, os, re, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
UA = {"User-Agent": "nqu97-site-build (static data export)"}
SCB = "https://api.scb.se/OV0104/v1/doris/sv/ssd/"

def get(url, text=False):
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
    return r.decode("utf-8-sig") if text else json.loads(r)

def scb(path, query):
    body = json.dumps({"query": query, "response": {"format": "json"}}).encode()
    req = urllib.request.Request(SCB + path, data=body, headers={**UA, "Content-Type": "text/plain"})
    return json.load(urllib.request.urlopen(req, timeout=120))

def write_js(rel, var, obj, header):
    path = os.path.join(ROOT, rel)
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"/* {header} */\nwindow.{var}=" + json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(rel, os.path.getsize(path), "bytes")

# ---------- KPI ----------
meta = get(SCB + "PR/PR0101/PR0101A/KPILevindexM")
months = next(v for v in meta["variables"] if v["code"] == "Tid")["values"]
res = scb("PR/PR0101/PR0101A/KPILevindexM", [{"code": "Tid", "selection": {"filter": "item", "values": months}}])
vals = {r["key"][-1]: r["values"][0] for r in res["data"]}
series = [float(vals[m]) if vals.get(m) not in (None, "..", "") else None for m in months]
write_js("sites/price-then/kpi.js", "KPI", {"start": months[0], "end": months[-1], "base": "juli 1914 = 100", "m": series},
         "Konsumentprisindex/levnadskostnadsindex per månad, juli 1914 = 100. Källa: SCB, tabell KPILevindexM. Byggd med scripts/sverige/build_sverige.py.")

# ---------- population ----------
def ages_hist(code):
    if code.endswith("+") or code in ("tot",):
        return None if code == "tot" else 100
    a = int(code); return min(a, 100)
pop = {}
meta = get(SCB + "BE/BE0101/BE0101A/BefolkningR1860N")
age_codes = [a for a in next(v for v in meta["variables"] if v["code"] == "Alder")["values"] if a != "tot"]
years = next(v for v in meta["variables"] if v["code"] == "Tid")["values"]
for chunk in [years[i:i + 40] for i in range(0, len(years), 40)]:
    res = scb("BE/BE0101/BE0101A/BefolkningR1860N", [
        {"code": "Alder", "selection": {"filter": "item", "values": age_codes}},
        {"code": "Kon", "selection": {"filter": "item", "values": ["1", "2"]}},
        {"code": "Tid", "selection": {"filter": "item", "values": chunk}}])
    for r in res["data"]:
        a, k, y = r["key"]; age = 100 if a.endswith("+") or int(a) >= 100 else int(a)
        pop.setdefault(y, [[0] * 101, [0] * 101])[int(k) - 1][age] += int(r["values"][0])
meta = get(SCB + "BE/BE0101/BE0101A/BefolkningR1860NCKM")
cv = {v["code"]: v for v in meta["variables"]}
ages25 = [a for a in cv["Alder"]["values"] if a.isdigit()] + ["100+1"]
res = scb("BE/BE0101/BE0101A/BefolkningR1860NCKM", [
    {"code": "Alder", "selection": {"filter": "item", "values": ages25}},
    {"code": "Kon", "selection": {"filter": "item", "values": ["1", "2"]}},
    {"code": "ContentsCode", "selection": {"filter": "item", "values": cv["ContentsCode"]["values"]}},
    {"code": "Tid", "selection": {"filter": "item", "values": cv["Tid"]["values"]}}])
for r in res["data"]:
    a, k, y = r["key"][0], r["key"][1], r["key"][-1]; age = 100 if not a.isdigit() else min(int(a), 100)
    pop.setdefault(y, [[0] * 101, [0] * 101])[int(k) - 1][age] += int(r["values"][0])
proj = {}
pyears = [str(y) for y in range(2026, 2071)]
meta = get(SCB + "BE/BE0401/BE0401A/BefolkprognRevNb")
cv = {v["code"]: v for v in meta["variables"]}
res = scb("BE/BE0401/BE0401A/BefolkprognRevNb", [
    {"code": "InrikesUtrikes", "selection": {"filter": "item", "values": ["83"]}},
    {"code": "Alder", "selection": {"filter": "item", "values": cv["Alder"]["values"]}},
    {"code": "Kon", "selection": {"filter": "item", "values": ["1", "2"]}},
    {"code": "Tid", "selection": {"filter": "item", "values": pyears}}])
for r in res["data"]:
    _, a, k, y = r["key"]; age = 100 if not a.isdigit() else min(int(a), 100)
    proj.setdefault(y, [[0] * 101, [0] * 101])[int(k) - 1][age] += int(float(r["values"][0]))
ys = sorted(pop, key=int)
write_js("sites/population-pyramid/pop.js", "POP", {"years": ys, "data": [pop[y] for y in ys], "proj": pyears, "pdata": [proj[y] for y in pyears],
         "note": "Folkmängd 31 december efter ålder (0-99, 100+) och kön [män, kvinnor]."},
         "Sveriges folkmängd efter ålder och kön 1860-2025 och SCB:s befolkningsframskrivning 2026-2070. Källa: SCB (BefolkningR1860N, BefolkningR1860NCKM, BefolkprognRevNb). Byggd med scripts/sverige/build_sverige.py.")
print("population 2024:", sum(map(sum, pop["2024"])), "2025:", sum(map(sum, pop.get("2025", [[0], [0]]))), "2070 projected:", sum(map(sum, proj["2070"])))

# ---------- SMHI ----------
SMHI = "https://opendata-download-metobs.smhi.se/api/version/1.0/parameter/{p}/station/{s}/period/{per}/data.csv"
def smhi_rows(p, s, per):
    try:
        text = get(SMHI.format(p=p, s=s, per=per), text=True)
    except Exception as e:
        print("  skip", p, s, per, e); return []
    out = []
    for line in text.splitlines():
        f = line.split(";")
        if len(f) >= 4 and f[0][:4].isdigit():
            out.append(f)
    return out
def monthly(stations):
    m = {}
    for s in stations:
        for per in ("corrected-archive", "latest-months"):
            for f in smhi_rows(22, s, per):
                # data rows carry the month in column 3; the station-position rows at the top do not
                if not re.fullmatch(r"\d{4}-\d{2}", f[2]): continue
                try: m[f[2]] = float(f[3])
                except ValueError: pass
    return m
STATIONS = [("lund", "Lund", [53430]), ("stockholm", "Stockholm", [98210, 98230]), ("harnosand", "Härnösand", [127380]), ("vinga", "Vinga (Göteborg)", [71380]), ("pitea", "Piteå", [161790])]
wx = {"stations": []}
for key, name, ids in STATIONS:
    m = monthly(ids)
    if not m: continue
    keys = sorted(m); y0, y1 = int(keys[0][:4]), int(keys[-1][:4])
    grid = [[m.get(f"{y}-{mo:02d}") for mo in range(1, 13)] for y in range(y0, y1 + 1)]
    wx["stations"].append({"key": key, "name": name, "ids": ids, "y0": y0, "last": keys[-1], "m": grid})
    print(key, y0, keys[-1])
daily = {}
for s in (98210, 98230):
    for per in ("corrected-archive", "latest-months"):
        for f in smhi_rows(2, s, per):
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", f[2]): continue
            try: daily[f[2]] = float(f[3])
            except ValueError: pass
dk = sorted(daily); dy0, dy1 = int(dk[0][:4]), int(dk[-1][:4])
import datetime
dgrid = []
for y in range(dy0, dy1 + 1):
    row = []
    for doy in range(366):
        dt = datetime.date(2000, 1, 1) + datetime.timedelta(days=doy)  # leap-year calendar, so 29 Feb has a slot
        row.append(daily.get(f"{y}-{dt.month:02d}-{dt.day:02d}"))
    dgrid.append(row)
wx["daily"] = {"station": "Stockholm", "ids": [98210, 98230], "y0": dy0, "last": dk[-1], "d": dgrid}
write_js("sites/weather-history/data.js", "WX", wx,
         "Månadsmedeltemperatur (SMHI parameter 22) för fem långa mätserier och dygnsmedeltemperatur i Stockholm (parameter 2, station 98210 och 98230). Källa: SMHI öppna data, CC BY 4.0. Byggd med scripts/sverige/build_sverige.py.")
print("daily Stockholm", dk[0], "->", dk[-1])
