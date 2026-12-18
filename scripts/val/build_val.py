# Build sites/valet-2026/data.js from Valmyndigheten's final 2026 Riksdag results (free to use with attribution).
# Per municipality: party shares 2026 and 2022, number of valid votes. Plus national result and seats.
import json, re, sys, time, urllib.request, unicodedata
BASE = "https://resultat.val.se/data/"
OUT = sys.argv[1]
def get(path):
    for i in range(4):
        try:
            with urllib.request.urlopen(BASE + path, timeout=60) as r: return json.load(r)
        except Exception as e:
            print("retry", path, e); time.sleep(2 + i * 2)
    raise SystemExit("failed " + path)
geo = get("valgeografi/valgeografi_val2026.json")
rd = [x for x in geo["valgeografi"] if x["kod"] == "RD"][0]
kmap = json.load(open(sys.argv[2], encoding="utf-8")) if len(sys.argv) > 2 else None
norm = lambda s: unicodedata.normalize("NFC", s).lower().replace(" kommun", "").replace("region ", "").strip()
PARTIES = ["S", "SD", "M", "V", "C", "KD", "MP", "L"]
def shares(block):
    out = {}; other26 = other22 = 0.0
    for p in block["partiroster"]:
        k = p["partiforkortning"]
        a, b = p.get("andelRoster"), p.get("andelRosterForegaendeVal")
        if k in PARTIES: out[k] = [a, b]
        else: other26 += a or 0; other22 += b or 0
    o = block.get("rosterOvrigaPartier")
    if isinstance(o, dict): other26 += o.get("andelRoster") or 0; other22 += o.get("andelRosterForegaendeVal") or 0
    out["Ö"] = [round(other26, 2), round(other22, 2)]
    return out
kommuner = {}
for vk in rd["valgeografi"]:
    code = vk["kod"]
    d = get(f"resultat/val2026/RD_{code}_S.json")
    kids = [c for c in vk["valgeografi"] if c["typ"] == "KOMMUN"]
    entries = d.get("valkretsar") or []
    if not kids or len(kids) == 1:  # the constituency is a single municipality (Stockholm, Göteborg, Malmö, Gotland)
        kc = kids[0]["kod"] if kids else (vk["valgeografi"] or [{}])[0].get("kod", "")[:4]
        nm = kids[0]["namn"] if kids else vk["namn"].replace(" kommun", "").replace(" län", "").replace("s kommun", "")
        kommuner[kc] = {"n": nm, "v": d["rosterPaverkaMandat"]["antalRoster"], "p": shares(d["rosterPaverkaMandat"])}
        continue
    byname = {norm(e["namn"]): e for e in entries}
    for k in kids:
        ALIAS = {"falun": "falu"}
        cand = [norm(k["namn"]), norm(k["namn"]) + "s", norm(k["namn"])[:-1] if norm(k["namn"]).endswith("s") else None, ALIAS.get(norm(k["namn"]))]
        e = next((byname[c] for c in cand if c and c in byname), None)
        if not e:
            e = next((v for n, v in byname.items() if n.startswith(norm(k["namn"]))), None)
        if not e: print("UNMATCHED", code, k["namn"], list(byname)[:6]); continue
        kommuner[k["kod"]] = {"n": k["namn"], "v": e["rosterPaverkaMandat"]["antalRoster"], "p": shares(e["rosterPaverkaMandat"])}
    time.sleep(0.3)
nat = get("resultat/val2026/RD_S.json")
national = {"p": shares(nat["rosterPaverkaMandat"]), "v": nat["rosterPaverkaMandat"]["antalRoster"], "turnout": nat["valdeltagande"], "turnout22": nat["valdeltagandeForegaendeVal"],
            "seats": {m["partiforkortning"]: [m["antalMandat"], m["antalMandatForegaendeVal"]] for m in nat["partiMandat"]}, "date": nat["valdatum"], "updated": nat["senasteUppdateringstid"], "count": nat["rakningstillfalle"]}
print(len(kommuner), "kommuner;", "national:", national["turnout"], national["seats"])
if kmap is not None:
    missing = [k for k in kmap if k not in kommuner]
    print("map kommuner missing in results:", missing)
js = "/* Riksdagsvalet 2026, slutligt resultat per kommun. Källa: Valmyndigheten (resultat.val.se), fri att använda med angiven källa. Byggd med build_val.py. */\nwindow.VAL=" + json.dumps({"national": national, "k": kommuner}, ensure_ascii=False, separators=(",", ":")) + ";\n"
open(OUT, "w", encoding="utf-8").write(js)
print("wrote", OUT, len(js) // 1024, "kB")
