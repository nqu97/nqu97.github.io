"use strict";
const $ = s => document.querySelector(s);

/* =========================================================
   Secure mode: PBKDF2-SHA-256 → AES-256-GCM (Web Crypto)
   Format: "nqu1." + base64( salt[16] | iv[12] | ciphertext+tag )
   ========================================================= */
const PREFIX = "nqu1.", ITER = 600000, SALT = 16, IV = 12;
const enc = new TextEncoder(), dec = new TextDecoder();

const toB64 = bytes => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
const fromB64 = b64 => Uint8Array.from(atob(b64.replace(/\s+/g, "")), c => c.charCodeAt(0));

async function deriveKey(password, salt){
  const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function encryptText(text, password){
  const salt = crypto.getRandomValues(new Uint8Array(SALT)), iv = crypto.getRandomValues(new Uint8Array(IV));
  const key = await deriveKey(password, salt);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(text)));
  const out = new Uint8Array(SALT + IV + ct.length); out.set(salt); out.set(iv, SALT); out.set(ct, SALT + IV);
  return PREFIX + toB64(out);
}
async function decryptText(payload, password){
  const p = payload.trim();
  if (!p.startsWith(PREFIX)) throw new Error("format");
  let bytes; try { bytes = fromB64(p.slice(PREFIX.length)); } catch { throw new Error("format"); }
  if (bytes.length < SALT + IV + 16) throw new Error("format");
  const key = await deriveKey(password, bytes.slice(0, SALT));
  try { return dec.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(SALT, SALT + IV) }, key, bytes.slice(SALT + IV))); }
  catch { throw new Error("auth"); } // wrong password or the text was changed
}

/* ---------- UI: secure mode ---------- */
let mode = "enc";
const msg = (el, text, kind = "info") => { el.textContent = text; el.className = "msg " + kind; };
function setMode(m){
  mode = m;
  $("#mEnc").classList.toggle("on", m === "enc"); $("#mDec").classList.toggle("on", m === "dec");
  $("#mEnc").setAttribute("aria-pressed", m === "enc"); $("#mDec").setAttribute("aria-pressed", m === "dec");
  $("#inputLabel").textContent = m === "enc" ? L("Text to encrypt") : L("Encrypted text (starts with nqu1.)");
  $("#outputLabel").textContent = m === "enc" ? L("Encrypted text") : L("Decrypted text");
  $("#input").placeholder = m === "enc" ? L("Write or paste your secret message…") : L("Paste the encrypted text here…");
  $("#pw").placeholder = m === "enc" ? L("Choose a strong password") : L("The password used to encrypt");
  $("#pw").autocomplete = m === "enc" ? "new-password" : "current-password";
  $("#run").textContent = m === "enc" ? L("🔒 Encrypt") : L("🔓 Decrypt");
  updateMeter(); msg($("#msg"), "");
}
$("#mEnc").addEventListener("click", () => setMode("enc"));
$("#mDec").addEventListener("click", () => setMode("dec"));
KIT.i18n(window.I18N, () => setMode(mode));

// auto-switch to decrypt when an encrypted payload is pasted in encrypt mode
$("#input").addEventListener("input", e => { if (mode === "enc" && e.target.value.trim().startsWith(PREFIX)) { setMode("dec"); msg($("#msg"), L("That looks encrypted, so I switched to Decrypt."), "info"); } });

/* password strength: rough entropy estimate from length and character classes */
function strength(pw){
  if (!pw) return { bits: 0, label: "" };
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26; if (/[A-Z]/.test(pw)) pool += 26; if (/\d/.test(pw)) pool += 10; if (/[^A-Za-z0-9]/.test(pw)) pool += 33;
  let bits = pw.length * Math.log2(Math.max(pool, 2));
  if (/^(.)\1+$/.test(pw) || /^(?:password|123456|qwerty|letmein|admin|lösenord)/i.test(pw)) bits = Math.min(bits, 10);
  const label = bits < 40 ? L("Weak: easy to guess") : bits < 60 ? L("Okay: fine for low-value secrets") : bits < 80 ? L("Strong") : L("Very strong");
  return { bits, label };
}
function updateMeter(){
  const pw = $("#pw").value, s = strength(pw), bar = $("#meterBar");
  const show = mode === "enc" && pw;
  bar.style.width = show ? Math.min(100, s.bits / 100 * 100) + "%" : "0";
  bar.style.background = s.bits < 40 ? "var(--bad)" : s.bits < 60 ? "var(--warn)" : "var(--accent)";
  $("#pwHint").textContent = show ? `${s.label} (≈${Math.round(s.bits)} ${L("bits")})` : "";
}
$("#pw").addEventListener("input", updateMeter);
$("#showPw").addEventListener("click", e => { const on = $("#pw").type === "password"; $("#pw").type = on ? "text" : "password"; e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.setAttribute("aria-label", on ? L("Hide password") : L("Show password")); });
$("#genPw").addEventListener("click", () => {
  const words = "amber,anchor,apple,arrow,atlas,badge,bamboo,beacon,birch,blossom,breeze,cactus,canyon,cedar,cello,cloud,comet,coral,cotton,crystal,dawn,delta,desert,ember,falcon,fern,fjord,forest,galaxy,garnet,glacier,harbor,hazel,horizon,island,ivory,jade,jungle,lagoon,lantern,lemon,lilac,lunar,maple,marble,meadow,meteor,mint,nebula,nectar,oasis,olive,orbit,pebble,pepper,pine,planet,prism,quartz,raven,ripple,river,saffron,sage,shadow,silver,spruce,stone,summit,thunder,tide,timber,topaz,tulip,velvet,violet,willow,winter,zephyr".split(",");
  const pick = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }; // tiny modulo bias is irrelevant for word picking at this size
  const pw = Array.from({ length: 5 }, () => words[pick(words.length)]).join("-") + "-" + (pick(90) + 10);
  $("#pw").value = pw; $("#pw").type = "text"; $("#showPw").setAttribute("aria-pressed", "true"); updateMeter();
  msg($("#msg"), L("Generated a password. Save it somewhere safe: without it the text can't be decrypted."), "info");
});

let busy = false;
$("#run").addEventListener("click", async () => {
  if (busy) return;
  const input = $("#input").value, pw = $("#pw").value;
  if (!input.trim()) return msg($("#msg"), mode === "enc" ? L("Write some text to encrypt.") : L("Paste the encrypted text first."), "err");
  if (!pw) return msg($("#msg"), L("Enter a password."), "err");
  if (!crypto.subtle) return msg($("#msg"), L("Encryption needs a secure page (https). Open the site over https."), "err");
  busy = true; $("#run").disabled = true; msg($("#msg"), mode === "enc" ? L("Encrypting…") : L("Decrypting…"), "info");
  try {
    const t0 = performance.now();
    const out = mode === "enc" ? await encryptText(input, pw) : await decryptText(input, pw);
    $("#output").value = out;
    msg($("#msg"), mode === "enc" ? L("✓ Encrypted in {ms} ms. Share it together with the password through a different channel.", { ms: Math.round(performance.now() - t0) }) : L("✓ Decrypted. The text has not been changed."), "ok");
    if (mode === "enc" && strength(pw).bits < 40) msg($("#msg"), L("✓ Encrypted, but the password is weak. Someone could guess it."), "err");
  } catch (e) {
    $("#output").value = "";
    msg($("#msg"), e.message === "format" ? L("This doesn't look like text from this tool. It should start with nqu1.") : e.message === "auth" ? L("Wrong password, or the encrypted text was changed or cut off.") : L("Something went wrong: ") + e.message, "err");
  } finally { busy = false; $("#run").disabled = false; updateButtons(); }
});
function updateButtons(){ const has = !!$("#output").value; ["#copy", "#download", "#swap"].forEach(s => $(s).disabled = !has); }
$("#copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#output").value); msg($("#msg"), L("Copied."), "ok"); } catch { $("#output").select(); msg($("#msg"), L("Select the text and copy it with Ctrl+C."), "info"); } });
$("#download").addEventListener("click", () => {
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([$("#output").value], { type: "text/plain" }));
  a.download = mode === "enc" ? "encrypted.txt" : "decrypted.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("#swap").addEventListener("click", () => { $("#input").value = $("#output").value; $("#output").value = ""; setMode(mode === "enc" ? "dec" : "enc"); updateButtons(); });
$("#clear").addEventListener("click", () => { ["#input", "#output", "#pw"].forEach(s => $(s).value = ""); updateMeter(); updateButtons(); msg($("#msg"), L("Cleared."), "info"); });
// Ctrl/Cmd+Enter runs
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !$("#panel-aes").hidden) $("#run").click(); });

/* ---------- tabs ---------- */
document.querySelectorAll('[role="tab"]').forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll('[role="tab"]').forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); document.getElementById(t.getAttribute("aria-controls")).hidden = !on; });
}));

/* =========================================================
   Classic ciphers (not secure; for learning)
   ========================================================= */
const shiftChar = (ch, k) => {
  const c = ch.charCodeAt(0);
  if (c >= 65 && c <= 90) return String.fromCharCode((c - 65 + k + 26 * 100) % 26 + 65);
  if (c >= 97 && c <= 122) return String.fromCharCode((c - 97 + k + 26 * 100) % 26 + 97);
  return ch; // other characters (å, ä, ö, digits, punctuation) stay as they are
};
const caesar = (s, k) => [...s].map(ch => shiftChar(ch, k)).join("");
function vigenere(s, key, dir){
  const ks = key.toUpperCase().replace(/[^A-Z]/g, "");
  if (!ks) throw new Error(L("The keyword needs at least one letter A–Z."));
  let j = 0;
  return [...s].map(ch => /[A-Za-z]/.test(ch) ? shiftChar(ch, dir * (ks.charCodeAt(j++ % ks.length) - 65)) : ch).join("");
}
const atbash = s => [...s].map(ch => { const c = ch.charCodeAt(0); return c >= 65 && c <= 90 ? String.fromCharCode(155 - c) : c >= 97 && c <= 122 ? String.fromCharCode(219 - c) : ch; }).join("");
const MORSE = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", "Å": ".--.-", "Ä": ".-.-", "Ö": "---.", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.", ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "-": "-....-", "/": "-..-.", "(": "-.--.", ")": "-.--.-", ":": "---...", "'": ".----.", '"': ".-..-.", "=": "-...-", "+": ".-.-.", "@": ".--.-." };
const UNMORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
const utf8b64 = { enc: s => toB64(enc.encode(s)), dec: s => dec.decode(fromB64(s)) };
const CIPHERS = {
  caesar: { enc: s => caesar(s, +$("#shift").value), dec: s => caesar(s, -$("#shift").value) },
  rot13: { enc: s => caesar(s, 13), dec: s => caesar(s, 13) },
  vigenere: { enc: s => vigenere(s, $("#key").value, 1), dec: s => vigenere(s, $("#key").value, -1) },
  atbash: { enc: atbash, dec: atbash },
  base64: { enc: utf8b64.enc, dec: s => { try { return utf8b64.dec(s); } catch { throw new Error(L("That is not valid Base64.")); } } },
  hex: { enc: s => [...enc.encode(s)].map(b => b.toString(16).padStart(2, "0")).join(" "),
         dec: s => { const h = s.replace(/[^0-9a-f]/gi, ""); if (h.length % 2) throw new Error(L("Hex needs an even number of digits.")); return dec.decode(Uint8Array.from(h.match(/../g) || [], x => parseInt(x, 16))); } },
  binary: { enc: s => [...enc.encode(s)].map(b => b.toString(2).padStart(8, "0")).join(" "),
            dec: s => { const bits = s.replace(/[^01]/g, ""); if (bits.length % 8) throw new Error(L("Binary needs groups of 8 bits.")); return dec.decode(Uint8Array.from(bits.match(/.{8}/g) || [], x => parseInt(x, 2))); } },
  morse: { enc: s => s.toUpperCase().split(/\s+/).filter(Boolean).map(w => [...w].map(c => MORSE[c] ?? "").filter(Boolean).join(" ")).join(" / "),
           dec: s => s.trim().split(/\s*\/\s*/).map(w => w.split(/\s+/).map(c => UNMORSE[c] ?? "�").join("")).join(" ") }
};
function syncCipherUI(){
  const c = $("#cipher").value;
  $("#shiftWrap").hidden = c !== "caesar"; $("#keyWrap").hidden = c !== "vigenere";
  $("#cBrute").hidden = !["caesar", "rot13"].includes(c); $("#brute").hidden = true;
}
$("#cipher").addEventListener("change", syncCipherUI); syncCipherUI();
function runClassic(dir){
  try { $("#cOut").value = CIPHERS[$("#cipher").value][dir]($("#cIn").value); msg($("#cMsg"), dir === "enc" ? L("Encoded.") : L("Decoded."), "ok"); }
  catch (e) { $("#cOut").value = ""; msg($("#cMsg"), e.message, "err"); }
}
$("#cEnc").addEventListener("click", () => runClassic("enc"));
$("#cDec").addEventListener("click", () => runClassic("dec"));
$("#cCopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#cOut").value); msg($("#cMsg"), L("Copied."), "ok"); } catch { $("#cOut").select(); } });

/* crack Caesar: try every shift and rank by how English-like the letter frequencies are */
const EN = { e: 12.7, t: 9.1, a: 8.2, o: 7.5, i: 7, n: 6.7, s: 6.3, h: 6.1, r: 6, d: 4.3, l: 4, c: 2.8, u: 2.8, m: 2.4, w: 2.4, f: 2.2, g: 2, y: 2, p: 1.9, b: 1.5, v: 1, k: .8, j: .2, x: .2, q: .1, z: .1 };
function score(s){
  const letters = s.toLowerCase().replace(/[^a-z]/g, ""); if (!letters.length) return Infinity;
  const count = {}; for (const ch of letters) count[ch] = (count[ch] || 0) + 1;
  let chi = 0; for (const [ch, p] of Object.entries(EN)) { const exp = letters.length * p / 100, got = count[ch] || 0; chi += (got - exp) ** 2 / exp; }
  return chi;
}
$("#cBrute").addEventListener("click", () => {
  const text = $("#cIn").value;
  const tries = Array.from({ length: 25 }, (_, i) => ({ k: i + 1, out: caesar(text, -(i + 1)) })).map(t => ({ ...t, sc: score(t.out) })).sort((a, b) => a.sc - b.sc);
  const box = $("#brute"); box.innerHTML = ""; box.hidden = false;
  tries.forEach((t, i) => { const d = document.createElement("div"); d.className = i === 0 ? "best" : ""; d.textContent = `${L("shift")} ${String(t.k).padStart(2)}: ${t.out.slice(0, 200)}`; box.append(d); });
  msg($("#cMsg"), L("Most likely shift: {k} (sorted by how English the result looks).", { k: tries[0].k }), "ok");
});

setMode("enc"); updateButtons();
window.__crypto = { encryptText, decryptText, CIPHERS, caesar, vigenere };
