/* Builds sites/clauder/semantic.json: for every word in the vocabulary, the pages on the site that are closest in meaning.
   A multilingual sentence model (multilingual-e5-small) is run once here and "distilled" into a small word→page table,
   so the browser never has to download the 135 MB model.
   Run after adding pages:  cd scripts/semantic && npm install && node build.mjs   (needs internet the first time) */
import { pipeline } from "@huggingface/transformers";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const sites = JSON.parse(fs.readFileSync(path.join(ROOT, "sites/sites.json"), "utf8")).filter(s => s.slug !== "clauder");
const ix = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(ROOT, "sites/search-index.json"), "utf8")).map(d => [d.slug, d]));
const readme = s => { try { return fs.readFileSync(path.join(ROOT, "sites", s, "README.md"), "utf8").replace(/^#.*$/m, "").replace(/[#*`|>-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 500); } catch (e) { return ""; } };
const tok = s => (String(s).toLowerCase().match(/[\p{L}]+/gu) || []).filter(w => w.length >= 3 && w.length <= 24);
const STOP = new Set("och att det som för med till den har inte ett han var jag hon men kan sig från när the and you that was for are with his they one have this all alla sidor sites".split(" "));

const words = new Set(fs.readFileSync(path.join(import.meta.dirname, "words.txt"), "utf8").split("\n").filter(Boolean));
const docs = sites.map(s => `passage: ${(ix[s.slug] && ix[s.slug].title) || s.title}. ${s.title}. ${s.description}. ${(s.tags || []).join(", ")}. ${readme(s.slug)}`);
for (const d of docs) for (const w of tok(d)) words.add(w);
const vocab = [...words].filter(w => !STOP.has(w)).sort();

const fe = await pipeline("feature-extraction", "Xenova/multilingual-e5-small", { dtype: "q8" });
const embed = async texts => (await fe(texts, { pooling: "mean", normalize: true })).tolist();
const D = [];
for (let i = 0; i < docs.length; i += 8) D.push(...await embed(docs.slice(i, i + 8)));
const dim = D[0].length, mean = Array.from({ length: dim }, (_, k) => D.reduce((a, d) => a + d[k], 0) / D.length);
const center = v => { const c = v.map((x, k) => x - mean[k]), n = Math.hypot(...c); return c.map(x => x / n); };
const Dc = D.map(center);

const table = {};
for (let i = 0; i < vocab.length; i += 128) {
  const batch = vocab.slice(i, i + 128), V = await embed(batch.map(w => "query: " + w));
  V.forEach((v, j) => {
    const q = center(v), s = Dc.map(d => d.reduce((a, x, k) => a + x * q[k], 0));
    const avg = s.reduce((a, b) => a + b, 0) / s.length, sd = Math.sqrt(s.reduce((a, b) => a + (b - avg) ** 2, 0) / s.length) || 1;
    const top = s.map((x, k) => [k, x]).sort((a, b) => b[1] - a[1]).slice(0, 4), best = top[0][1];
    if (best < 0.13) return;
    const keep = top.filter(([k, x]) => x >= Math.max(0.12, best * 0.7) && (x - avg) / sd > 2).map(([k, x]) => [k, Math.round(x * 100)]);
    if (keep.length) table[batch[j]] = keep;
  });
  if (i % 2560 === 0) console.log(`${i}/${vocab.length}`);
}
const out = { v: 1, model: "Xenova/multilingual-e5-small (q8), distilled to a word→page table", built: new Date().toISOString().slice(0, 10), sites: sites.map(s => s.slug), words: table };
fs.writeFileSync(path.join(ROOT, "sites/clauder/semantic.json"), JSON.stringify(out));
console.log(`semantic.json: ${Object.keys(table).length} words, ${sites.length} pages`);
