#!/usr/bin/env python3
"""Build sites/sql-playground/data.sql: Swedish municipalities and counties (SCB) plus the 2026 Riksdag
election results per municipality (Valmyndigheten, via sites/valet-2026/data.js).

Sources (open data):
  SCB BefolkningNy  - population 31 Dec 2014 and 2024 per county and municipality
  SCB Areal2025     - land area 1 Jan 2025 per municipality (km2)
  Valmyndigheten    - final result of the 2026 Riksdag election per municipality (already bundled in valet-2026)
Run: python3 scripts/sql/build_sql_data.py
"""
import json, re, subprocess, urllib.request, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
API = "https://api.scb.se/OV0104/v1/doris/sv/ssd/"
UA = {"User-Agent": "nqu97-site-build (static data export)", "Content-Type": "text/plain"}

def get(url):
    return json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60))

def post(url, query):
    body = json.dumps({"query": query, "response": {"format": "json"}}).encode()
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=body, headers=UA), timeout=60))

meta = get(API + "BE/BE0101/BE0101A/BefolkningNy")
reg = next(v for v in meta["variables"] if v["code"] == "Region")
names = dict(zip(reg["values"], reg["valueTexts"]))
lan = [c for c in reg["values"] if len(c) == 2 and c != "00"]
kom = [c for c in reg["values"] if len(c) == 4]

pop = {}
res = post(API + "BE/BE0101/BE0101A/BefolkningNy", [
    {"code": "Region", "selection": {"filter": "item", "values": lan + kom}},
    {"code": "ContentsCode", "selection": {"filter": "item", "values": ["BE0101N1"]}},
    {"code": "Tid", "selection": {"filter": "item", "values": ["2014", "2024"]}}])
for row in res["data"]:
    region, year = row["key"][0], row["key"][1]
    pop.setdefault(region, {})[year] = int(row["values"][0])

area = {}
res = post(API + "MI/MI0802/Areal2025", [
    {"code": "Region", "selection": {"filter": "item", "values": kom}},
    {"code": "ArealTyp", "selection": {"filter": "item", "values": ["01"]}},
    {"code": "ContentsCode", "selection": {"filter": "item", "values": ["000007DY"]}},
    {"code": "Tid", "selection": {"filter": "item", "values": ["2025"]}}])
for row in res["data"]:
    area[row["key"][0]] = float(row["values"][0])

js = open(os.path.join(ROOT, "sites/valet-2026/data.js"), encoding="utf-8").read()
val = json.loads(re.search(r"window\.VAL\s*=\s*(\{.*\})\s*;?\s*$", js, re.S).group(1))["k"]

PARTIES = [("S", "Socialdemokraterna"), ("M", "Moderaterna"), ("SD", "Sverigedemokraterna"), ("V", "Vänsterpartiet"), ("C", "Centerpartiet"),
           ("KD", "Kristdemokraterna"), ("MP", "Miljöpartiet de gröna"), ("L", "Liberalerna"), ("Ö", "Övriga partier")]

def q(s):
    return "'" + str(s).replace("'", "''") + "'"

out = ["-- Övningsdata för SQL-lekplatsen. Källor: SCB (folkmängd 2014 och 2024, landareal 2025) och Valmyndigheten (riksdagsvalet 2026).",
       "CREATE TABLE lan (lanskod TEXT PRIMARY KEY, namn TEXT NOT NULL, folkmangd_2024 INTEGER);",
       "CREATE TABLE kommuner (kommunkod TEXT PRIMARY KEY, namn TEXT NOT NULL, lanskod TEXT NOT NULL REFERENCES lan(lanskod), folkmangd_2014 INTEGER, folkmangd_2024 INTEGER, landareal_km2 REAL, roster_2026 INTEGER);",
       "CREATE TABLE partier (parti TEXT PRIMARY KEY, namn TEXT NOT NULL);",
       "CREATE TABLE valresultat (kommunkod TEXT NOT NULL REFERENCES kommuner(kommunkod), parti TEXT NOT NULL REFERENCES partier(parti), procent_2026 REAL, procent_2022 REAL, PRIMARY KEY (kommunkod, parti));"]
for c in lan:
    out.append(f"INSERT INTO lan VALUES ({q(c)},{q(names[c])},{pop[c]['2024']});")
missing = []
for c in kom:
    if c not in val:
        missing.append(c)
    v = val.get(c, {})
    out.append(f"INSERT INTO kommuner VALUES ({q(c)},{q(names[c])},{q(c[:2])},{pop[c].get('2014', 'NULL')},{pop[c]['2024']},{area.get(c, 'NULL')},{v.get('v', 'NULL')});")
for p, n in PARTIES:
    out.append(f"INSERT INTO partier VALUES ({q(p)},{q(n)});")
for c in kom:
    for p, _ in PARTIES:
        r = val.get(c, {}).get("p", {}).get(p)
        if r:
            out.append(f"INSERT INTO valresultat VALUES ({q(c)},{q(p)},{r[0]},{r[1]});")
path = os.path.join(ROOT, "sites/sql-playground/data.sql")
open(path, "w", encoding="utf-8").write("\n".join(out) + "\n")
print(f"{len(lan)} län, {len(kom)} kommuner, missing election data: {missing}, wrote {os.path.getsize(path)} bytes")
