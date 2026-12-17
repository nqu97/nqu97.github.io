const $ = s => document.querySelector(s);
const log = (...a) => { const l = $("#log"); l.textContent += `[${new Date().toLocaleTimeString()}] ${a.join(" ")}\n`; l.scrollTop = l.scrollHeight; };
$("#loaded").textContent = new Date().toLocaleString();

/* self-tests (sync or async; each returns true/false or a Promise) */
const tryIt = f => { try { return !!f(); } catch { return false; } };
const timeout = (p, ms = 4000) => Promise.race([p, new Promise(r => setTimeout(() => r(false), ms))]);
const tests = {
  "Core": [
    ["JavaScript runs", () => true],
    ["Modern JS syntax", () => tryIt(() => new Function("const {a=1}={}; return a?.toString() ?? 'x'")())],
    ["Async/await", async () => (await Promise.resolve(42)) === 42],
    ["BigInt", () => tryIt(() => BigInt(2) ** 64n > 0n)],
    ["Intl date formatting", () => tryIt(() => new Intl.DateTimeFormat("en").format(new Date()))],
    ["structuredClone", () => typeof structuredClone === "function"],
    ["Web Workers", () => tryIt(() => { const w = new Worker(URL.createObjectURL(new Blob([""], { type: "text/javascript" }))); w.terminate(); return true; })]
  ],
  "Storage": [
    ["localStorage", () => tryIt(() => { localStorage.setItem("_t", "1"); localStorage.removeItem("_t"); return true; })],
    ["sessionStorage", () => tryIt(() => { sessionStorage.setItem("_t", "1"); sessionStorage.removeItem("_t"); return true; })],
    ["Cookies enabled", () => navigator.cookieEnabled],
    ["IndexedDB read/write", () => timeout(new Promise(res => {
      try {
        const rq = indexedDB.open("selftest", 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore("s");
        rq.onerror = () => res(false);
        rq.onsuccess = () => { const db = rq.result, tx = db.transaction("s", "readwrite"); tx.objectStore("s").put("ok", "k"); tx.oncomplete = () => { db.close(); res(true); }; tx.onerror = () => res(false); };
      } catch { res(false); }
    }))],
    ["Cache API", async () => { try { const c = await caches.open("selftest"); await c.put("/selftest", new Response("ok")); const ok = await (await c.match("/selftest")).text() === "ok"; await caches.delete("selftest"); return ok; } catch { return false; } }]
  ],
  "Network & security": [
    ["Served over HTTPS", () => location.protocol === "https:"],
    ["Secure context", () => window.isSecureContext],
    ["Online", () => navigator.onLine],
    ["fetch API", () => "fetch" in window],
    ["GitHub API reachable", async () => { try { return (await timeout(fetch("https://api.github.com/zen"))).ok; } catch { return false; } }],
    ["Web Crypto SHA-256", async () => { try { const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("abc")); return new Uint8Array(h)[0] === 0xba; } catch { return false; } }],
    ["crypto.randomUUID", () => tryIt(() => crypto.randomUUID().length === 36)],
    ["Service Worker support", () => "serviceWorker" in navigator]
  ],
  "Graphics & media": [
    ["CSS variables", () => CSS.supports("color", "var(--x)")],
    ["CSS grid", () => CSS.supports("display", "grid")],
    ["CSS :has()", () => tryIt(() => CSS.supports("selector(:has(a))"))],
    ["Canvas 2D", () => tryIt(() => !!document.createElement("canvas").getContext("2d"))],
    ["WebGL", () => tryIt(() => !!document.createElement("canvas").getContext("webgl"))],
    ["WebGL2", () => tryIt(() => !!document.createElement("canvas").getContext("webgl2"))],
    ["Web Audio", () => "AudioContext" in window || "webkitAudioContext" in window],
    ["WebP image decode", () => timeout(new Promise(r => { const i = new Image(); i.onload = () => r(i.width === 1); i.onerror = () => r(false); i.src = "data:image/webp;base64,UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA=="; }))]
  ],
  "Device APIs": [
    ["Clipboard API", () => !!navigator.clipboard],
    ["Notifications API", () => "Notification" in window],
    ["Geolocation API", () => "geolocation" in navigator],
    ["Touch support", () => "ontouchstart" in window || navigator.maxTouchPoints > 0],
    ["WebSocket", () => "WebSocket" in window],
    ["WebRTC", () => "RTCPeerConnection" in window],
    ["Camera/mic API", () => !!navigator.mediaDevices?.getUserMedia],
    ["Gamepad API", () => "getGamepads" in navigator],
    ["Vibration API", () => "vibrate" in navigator],
    ["Battery API", () => "getBattery" in navigator],
    ["Screen Wake Lock", () => "wakeLock" in navigator],
    ["Web Share", () => "share" in navigator],
    ["Web Bluetooth", () => "bluetooth" in navigator],
    ["WebUSB", () => "usb" in navigator],
    ["Web Serial", () => "serial" in navigator],
    ["WebHID", () => "hid" in navigator],
    ["Web MIDI", () => "requestMIDIAccess" in navigator]
  ],
  "Modern web APIs": [
    ["IntersectionObserver", () => "IntersectionObserver" in window],
    ["ResizeObserver", () => "ResizeObserver" in window],
    ["MutationObserver fires", () => timeout(new Promise(r => { const d = document.createElement("div"); new MutationObserver(() => r(true)).observe(d, { childList: true }); d.append("x"); }), 1000)],
    ["AbortController", () => tryIt(() => { const c = new AbortController(); c.abort(); return c.signal.aborted; })],
    ["BroadcastChannel", () => "BroadcastChannel" in window],
    ["TextEncoder/Decoder", () => tryIt(() => new TextDecoder().decode(new TextEncoder().encode("åäö")) === "åäö")],
    ["CompressionStream gzip round-trip", async () => { try { const data = new TextEncoder().encode("hello ".repeat(100)); const c = new Blob([data]).stream().pipeThrough(new CompressionStream("gzip")); const d = await new Response(c.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); return d.byteLength === data.byteLength; } catch { return false; } }],
    ["Streams API", () => "ReadableStream" in window && "WritableStream" in window],
    ["WebAssembly instantiate", async () => { try { const m = await WebAssembly.instantiate(new Uint8Array([0,97,115,109,1,0,0,0,1,7,1,96,2,127,127,1,127,3,2,1,0,7,7,1,3,97,100,100,0,0,10,9,1,7,0,32,0,32,1,106,11])); return m.instance.exports.add(2, 3) === 5; } catch { return false; } }],
    ["OffscreenCanvas", () => "OffscreenCanvas" in window],
    ["WebGPU", () => "gpu" in navigator],
    ["Web Locks", () => "locks" in navigator],
    ["Permissions API", () => "permissions" in navigator],
    ["Storage estimate", async () => { try { const e = await navigator.storage.estimate(); return e.quota > 0; } catch { return false; } }],
    ["Payment Request", () => "PaymentRequest" in window],
    ["Speech synthesis", () => "speechSynthesis" in window],
    ["Speech recognition", () => "SpeechRecognition" in window || "webkitSpeechRecognition" in window],
    ["Fullscreen API", () => !!document.documentElement.requestFullscreen],
    ["Picture-in-Picture", () => "pictureInPictureEnabled" in document],
    ["View Transitions", () => "startViewTransition" in document],
    ["Popover API", () => HTMLElement.prototype.hasOwnProperty("popover")],
    ["<dialog> element", () => typeof HTMLDialogElement === "function"],
    ["Import maps", () => tryIt(() => HTMLScriptElement.supports("importmap"))]
  ],
  "CSS features": [
    ["Flexbox gap", () => CSS.supports("gap", "1px")],
    ["Subgrid", () => CSS.supports("grid-template-columns", "subgrid")],
    ["Container queries", () => CSS.supports("container-type", "inline-size")],
    ["CSS nesting", () => tryIt(() => { const st = new CSSStyleSheet(); st.replaceSync("a{&:hover{color:red}}"); return st.cssRules[0].cssRules?.length === 1; })],
    ["color-mix()", () => CSS.supports("color", "color-mix(in srgb, red, blue)")],
    ["oklch() colors", () => CSS.supports("color", "oklch(70% 0.1 200)")],
    ["aspect-ratio", () => CSS.supports("aspect-ratio", "1 / 1")],
    ["backdrop-filter", () => CSS.supports("backdrop-filter", "blur(2px)") || CSS.supports("-webkit-backdrop-filter", "blur(2px)")],
    ["Scroll snap", () => CSS.supports("scroll-snap-type", "x mandatory")],
    ["Scroll-driven animations", () => CSS.supports("animation-timeline", "scroll()")],
    ["Cascade layers", () => tryIt(() => { const st = new CSSStyleSheet(); st.replaceSync("@layer a{}"); return st.cssRules.length === 1; })],
    ["AVIF image decode", () => timeout(new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A="; }))]
  ],
  "Workers & threads": [
    ["Worker message round-trip", () => timeout(new Promise(r => { try { const w = new Worker(URL.createObjectURL(new Blob(["onmessage=e=>postMessage(e.data*2)"], { type: "text/javascript" }))); w.onmessage = e => { w.terminate(); r(e.data === 42); }; w.onerror = () => r(false); w.postMessage(21); } catch { r(false); } }), 3000)],
    ["Transferable ArrayBuffer", () => tryIt(() => { const b = new ArrayBuffer(8); structuredClone(b, { transfer: [b] }); return b.byteLength === 0; })],
    ["SharedArrayBuffer", () => typeof SharedArrayBuffer === "function"],
    ["Cross-origin isolated", () => window.crossOriginIsolated === true],
    ["Atomics", () => typeof Atomics === "object"],
    ["MessageChannel", () => timeout(new Promise(r => { const c = new MessageChannel(); c.port2.onmessage = e => r(e.data === "ok"); c.port1.postMessage("ok"); }), 1000)],
    ["queueMicrotask", () => timeout(new Promise(r => queueMicrotask(() => r(true))), 500)],
    ["requestIdleCallback", () => "requestIdleCallback" in window],
    ["Scheduler API", () => "scheduler" in window]
  ],
  "Media codecs": [
    ["MP4 / H.264", () => !!document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"')],
    ["WebM / VP9", () => !!document.createElement("video").canPlayType('video/webm; codecs="vp9"')],
    ["AV1", () => !!document.createElement("video").canPlayType('video/mp4; codecs="av01.0.05M.08"')],
    ["HEVC / H.265", () => !!document.createElement("video").canPlayType('video/mp4; codecs="hvc1.1.6.L93.B0"')],
    ["MP3 audio", () => !!document.createElement("audio").canPlayType("audio/mpeg")],
    ["AAC audio", () => !!document.createElement("audio").canPlayType('audio/mp4; codecs="mp4a.40.2"')],
    ["Opus audio", () => !!document.createElement("audio").canPlayType('audio/ogg; codecs="opus"')],
    ["FLAC audio", () => !!document.createElement("audio").canPlayType("audio/flac")],
    ["Media Source Extensions", () => "MediaSource" in window || "ManagedMediaSource" in window],
    ["MediaRecorder", () => "MediaRecorder" in window],
    ["WebCodecs", () => "VideoEncoder" in window],
    ["Generate WAV & decode", async () => { try { const AC = window.OfflineAudioContext || window.webkitOfflineAudioContext; const ctx = new AC(1, 4410, 44100); const o = ctx.createOscillator(); o.connect(ctx.destination); o.start(); const buf = await ctx.startRendering(); return buf.length === 4410 && buf.getChannelData(0).some(v => v !== 0); } catch { return false; } }]
  ],
  "Internationalization": [
    ["Intl.NumberFormat (sv-SE)", () => tryIt(() => new Intl.NumberFormat("sv-SE").format(1234.5).replace(/\s/g, " ") === "1 234,5")],
    ["Intl currency", () => tryIt(() => new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(5) === "€5.00")],
    ["Intl.RelativeTimeFormat", () => tryIt(() => new Intl.RelativeTimeFormat("en").format(-1, "day") === "1 day ago")],
    ["Intl.PluralRules", () => tryIt(() => new Intl.PluralRules("en").select(1) === "one")],
    ["Intl.ListFormat", () => tryIt(() => new Intl.ListFormat("en").format(["a", "b", "c"]) === "a, b, and c")],
    ["Intl.Segmenter (emoji)", () => tryIt(() => [...new Intl.Segmenter().segment("👨‍👩‍👧x")].length === 2)],
    ["Intl.DisplayNames", () => tryIt(() => new Intl.DisplayNames(["en"], { type: "region" }).of("SE") === "Sweden")],
    ["Collator sorts å ä ö (sv)", () => tryIt(() => ["ö", "a", "å", "ä"].sort(new Intl.Collator("sv").compare).join("") === "aåäö")],
    ["Temporal API", () => typeof Temporal === "object"],
    ["RTL text direction", () => tryIt(() => { const d = document.createElement("div"); d.dir = "rtl"; document.body.append(d); const ok = getComputedStyle(d).direction === "rtl"; d.remove(); return ok; })]
  ],
  "JavaScript features": [
    ["Array.prototype.at / findLast", () => tryIt(() => [1, 2, 3].at(-1) === 3 && [1, 2, 3].findLast(x => x < 3) === 2)],
    ["Array toSorted / toReversed", () => tryIt(() => [3, 1, 2].toSorted().join() === "1,2,3")],
    ["Object.groupBy", () => typeof Object.groupBy === "function"],
    ["Promise.withResolvers", () => typeof Promise.withResolvers === "function"],
    ["Set methods (union)", () => typeof Set.prototype.union === "function"],
    ["Iterator helpers", () => typeof Iterator === "function" && typeof Iterator.prototype.map === "function"],
    ["String.isWellFormed", () => typeof "".isWellFormed === "function"],
    ["RegExp v flag", () => tryIt(() => new RegExp("[\\p{L}--[a-z]]", "v").test("A"))],
    ["Top-level class fields & #private", () => tryIt(() => new Function("class A{#x=1;static y=2;get x(){return this.#x}} return new A().x===1")())],
    ["WeakRef / FinalizationRegistry", () => typeof WeakRef === "function" && typeof FinalizationRegistry === "function"],
    ["Array.fromAsync", () => typeof Array.fromAsync === "function"],
    ["Error cause", () => tryIt(() => new Error("x", { cause: 1 }).cause === 1)]
  ],
  "Security & identity": [
    ["WebAuthn / passkeys", () => "PublicKeyCredential" in window],
    ["Platform authenticator available", async () => { try { return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); } catch { return false; } }],
    ["Credential Management", () => "credentials" in navigator],
    ["Trusted Types", () => "trustedTypes" in window],
    ["Sanitizer / setHTMLUnsafe", () => "setHTMLUnsafe" in Element.prototype],
    ["Storage Access API", () => "requestStorageAccess" in document],
    ["Referrer policy readable", () => typeof document.referrer === "string"],
    ["iframe sandbox attribute", () => "sandbox" in document.createElement("iframe")],
    ["Subresource integrity attr", () => "integrity" in document.createElement("script")],
    ["CSP violation events", () => "SecurityPolicyViolationEvent" in window],
    ["crypto.subtle AES-GCM round-trip", async () => { try { const k = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]); const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode("secret")); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, k, ct)) === "secret"; } catch { return false; } }],
    ["crypto.subtle ECDSA sign/verify", async () => { try { const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]); const d = new TextEncoder().encode("msg"), alg = { name: "ECDSA", hash: "SHA-256" }; return await crypto.subtle.verify(alg, k.publicKey, await crypto.subtle.sign(alg, k.privateKey, d), d); } catch { return false; } }],
    ["Ed25519 keys", async () => { try { await crypto.subtle.generateKey({ name: "Ed25519" }, false, ["sign", "verify"]); return true; } catch { return false; } }]
  ],
  "DOM & rendering": [
    ["Custom elements", () => tryIt(() => { const n = "x-test-" + Date.now(); customElements.define(n, class extends HTMLElement {}); return !!customElements.get(n); })],
    ["Shadow DOM", () => tryIt(() => !!document.createElement("div").attachShadow({ mode: "open" }))],
    ["Declarative Shadow DOM", () => HTMLTemplateElement.prototype.hasOwnProperty("shadowRootMode")],
    ["<template> content", () => tryIt(() => { const t = document.createElement("template"); t.innerHTML = "<b>x</b>"; return t.content.firstChild.tagName === "B"; })],
    ["Web Animations API", () => tryIt(() => { const a = document.createElement("div").animate([{ opacity: 0 }, { opacity: 1 }], 10); a.cancel(); return true; })],
    ["Element.checkVisibility", () => "checkVisibility" in Element.prototype],
    ["inert attribute", () => "inert" in HTMLElement.prototype],
    ["scrollend event", () => "onscrollend" in window],
    ["Pointer Events", () => "PointerEvent" in window],
    ["Pointer Lock", () => "requestPointerLock" in Element.prototype],
    ["Selection API", () => typeof getSelection === "function"],
    ["EyeDropper", () => "EyeDropper" in window],
    ["File System Access", () => "showOpenFilePicker" in window],
    ["Origin Private File System", async () => { try { const root = await navigator.storage.getDirectory(); const fh = await root.getFileHandle("selftest.txt", { create: true }); const w = await fh.createWritable(); await w.write("ok"); await w.close(); const ok = await (await fh.getFile()).text() === "ok"; await root.removeEntry("selftest.txt"); return ok; } catch { return false; } }]
  ],
  "User preferences (info)": [
    ["Prefers dark mode", () => matchMedia("(prefers-color-scheme: dark)").matches],
    ["Prefers reduced motion", () => matchMedia("(prefers-reduced-motion: reduce)").matches],
    ["Prefers more contrast", () => matchMedia("(prefers-contrast: more)").matches],
    ["Fine pointer (mouse)", () => matchMedia("(pointer: fine)").matches],
    ["Hover capable", () => matchMedia("(hover: hover)").matches],
    ["Wide color gamut (P3)", () => matchMedia("(color-gamut: p3)").matches],
    ["HDR display", () => matchMedia("(dynamic-range: high)").matches],
    ["Installed as app (standalone)", () => matchMedia("(display-mode: standalone)").matches]
  ]
};
const results = [];
async function runTests(){
  const ul = $("#checks"); ul.innerHTML = ""; let pass = 0, total = 0; results.length = 0;
  $("#status").textContent = "running…";
  const t0 = performance.now();
  for (const [group, list] of Object.entries(tests)) {
    ul.insertAdjacentHTML("beforeend", `<li class="group">${group}</li>`);
    const rows = list.map(([name]) => { const li = document.createElement("li"); li.innerHTML = `<span></span><span class="muted">…</span>`; li.firstChild.textContent = name; ul.append(li); return li; });
    await Promise.all(list.map(async ([name, fn], i) => {
      let ok; try { ok = !!(await fn()); } catch { ok = false; }
      const info = group.includes("(info)");
      if (info) { rows[i].lastChild.className = "muted"; rows[i].lastChild.textContent = ok ? "YES" : "NO"; return; }
      total++; pass += ok;
      rows[i].lastChild.className = ok ? "ok" : "bad"; rows[i].lastChild.textContent = ok ? "PASS" : "FAIL";
      results.push({ group, name, pass: ok }); if (ok) rows[i].classList.add("passed");
      if (!ok) log("FAIL:", group, "›", name);
    }));
  }
  const ms = Math.round(performance.now() - t0);
  $("#score").textContent = `${pass}/${total}`;
  $("#status").textContent = pass === total ? "all tests passing" : `${total - pass} failing`;
  log("Self-tests:", `${pass}/${total}`, "passed in", ms + "ms");
  history_.unshift({ at: new Date().toLocaleString(), pass, total, ms }); history_.length = Math.min(history_.length, 10);
  localStorage.setItem("testHistory", JSON.stringify(history_)); showHistory();
}
$("#rerun").onclick = runTests;
const history_ = JSON.parse(localStorage.getItem("testHistory") || "[]");
function showHistory(){ $("#histOut").textContent = history_.length ? history_.map(h => `${h.at}  ${h.pass}/${h.total}  ${h.ms} ms`).join("\n") : "No runs yet."; }
$("#histClear").onclick = () => { history_.length = 0; localStorage.removeItem("testHistory"); showHistory(); };
const report = () => ({ generated: new Date().toISOString(), url: location.href, userAgent: navigator.userAgent, score: $("#score").textContent, results });
$("#copyRes").onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(report(), null, 2)); log("Results copied"); } catch (e) { log("Copy failed:", e.message); } };
$("#dlRes").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(report(), null, 2)], { type: "application/json" })); a.download = `test-results-${Date.now()}.json`; a.click(); URL.revokeObjectURL(a.href); log("Results downloaded"); };
$("#onlyFail").onchange = e => $("#checks").classList.toggle("only-fail", e.target.checked);
runTests();

/* performance */
addEventListener("load", () => setTimeout(() => {
  const nav = performance.getEntriesByType("navigation")[0] || {};
  const paint = Object.fromEntries(performance.getEntriesByType("paint").map(p => [p.name, p.startTime]));
  const perf = {
    "DNS": nav.domainLookupEnd - nav.domainLookupStart,
    "TTFB": nav.responseStart - nav.requestStart,
    "First paint": paint["first-paint"],
    "First contentful paint": paint["first-contentful-paint"],
    "DOM ready": nav.domContentLoadedEventEnd,
    "Load complete": nav.loadEventEnd || performance.now(),
    "Transfer size": nav.transferSize != null ? (nav.transferSize / 1024).toFixed(1) + " KB" : null,
    "JS heap": performance.memory ? (performance.memory.usedJSHeapSize / 1048576).toFixed(1) + " MB" : null
  };
  $("#perf").innerHTML = "";
  for (const [k, v] of Object.entries(perf)) {
    const val = v == null || Number.isNaN(v) ? "n/a" : typeof v === "number" ? Math.round(v) + " ms" : v;
    $("#perf").insertAdjacentHTML("beforeend", `<dt>${k}</dt><dd>${val}</dd>`);
  }
  let frames = 0; const f0 = performance.now();
  (function tick(t){ frames++; if (t - f0 < 1000) requestAnimationFrame(tick); else $("#perf").insertAdjacentHTML("beforeend", `<dt>Frame rate</dt><dd>${frames} fps</dd>`); })(f0);
}, 0));

/* interactive tests */
const itOut = m => { $("#itOut").textContent = m; log(m); };
const interactive = {
  clip: async () => { await navigator.clipboard.writeText("nqu97 clipboard test"); return "Clipboard: wrote text OK"; },
  notify: async () => { const p = await Notification.requestPermission(); if (p === "granted") new Notification("nqu97 test", { body: "Notifications work!" }); return "Notification permission: " + p; },
  geo: () => new Promise((res, rej) => navigator.geolocation.getCurrentPosition(p => res(`Location: ${p.coords.latitude.toFixed(3)}, ${p.coords.longitude.toFixed(3)} (±${Math.round(p.coords.accuracy)} m)`), e => rej(e), { timeout: 10000 })),
  cam: async () => { const st = await navigator.mediaDevices.getUserMedia({ video: true }); const t = st.getVideoTracks()[0]; const s = t.getSettings(); st.getTracks().forEach(x => x.stop()); return `Camera: ${t.label || "OK"} ${s.width || "?"}×${s.height || "?"} (stopped)`; },
  speak: async () => { speechSynthesis.speak(new SpeechSynthesisUtterance("Hello from the test page")); return "Speech: speaking (" + speechSynthesis.getVoices().length + " voices)"; },
  vibrate: async () => "Vibrate: " + (navigator.vibrate?.([100, 50, 100]) ? "OK" : "not supported"),
  full: async () => { if (document.fullscreenElement) { await document.exitFullscreen(); return "Fullscreen: exited"; } await document.documentElement.requestFullscreen(); return "Fullscreen: entered (click again to exit)"; },
  share: async () => { await navigator.share({ title: "nqu97 test page", url: location.href }); return "Share: OK"; }
};
document.querySelectorAll("[data-it]").forEach(b => b.onclick = async () => {
  try { itOut("✅ " + await interactive[b.dataset.it]()); }
  catch (e) { itOut(`❌ ${b.textContent}: ${e.message || e.name || e}`); }
});

/* input tester */
const ib = $("#inputBox"), inLines = [];
const inLog = t => { inLines.unshift(t); inLines.length = Math.min(inLines.length, 6); $("#inputOut").textContent = inLines.join("\n"); ib.textContent = t; };
ib.addEventListener("keydown", e => { e.preventDefault(); inLog(`key: ${[e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Meta"].filter(Boolean).concat(e.key === " " ? "Space" : e.key).join("+")} (code ${e.code})`); });
ib.addEventListener("pointerdown", e => { ib.focus(); inLog(`${e.pointerType} down: button ${e.button} @ ${Math.round(e.offsetX)},${Math.round(e.offsetY)} pressure ${e.pressure.toFixed(2)}`); });
ib.addEventListener("wheel", e => { e.preventDefault(); inLog(`wheel: dx ${Math.round(e.deltaX)} dy ${Math.round(e.deltaY)}`); }, { passive: false });
ib.addEventListener("contextmenu", e => { e.preventDefault(); inLog("contextmenu (right click / long press)"); });
ib.addEventListener("dblclick", () => inLog("double click"));

/* render stress test */
$("#stressBtn").onclick = () => {
  const cv = $("#stressCv"), ctx = cv.getContext("2d"), N = +$("#stressN").value;
  cv.width = cv.clientWidth * devicePixelRatio; cv.height = 120 * devicePixelRatio;
  const W = cv.width, H = cv.height, pts = Array.from({ length: N }, () => [Math.random() * W, Math.random() * H, Math.random() * 2 - 1, Math.random() * 2 - 1]);
  const color = getComputedStyle(document.documentElement).getPropertyValue("--accent");
  let frames = 0, worst = 0, last = performance.now(); const t0 = last;
  $("#stressBtn").disabled = true; $("#stressOut").textContent = `Running with ${N} particles…`;
  (function frame(t){
    worst = Math.max(worst, t - last); last = t; frames++;
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = color;
    for (const p of pts) { p[0] += p[2]; p[1] += p[3]; if (p[0] < 0 || p[0] > W) p[2] *= -1; if (p[1] < 0 || p[1] > H) p[3] *= -1; ctx.fillRect(p[0], p[1], 2, 2); }
    if (t - t0 < 5000) return requestAnimationFrame(frame);
    const fps = frames / ((t - t0) / 1000);
    $("#stressOut").textContent = `${N} particles: avg ${fps.toFixed(1)} fps, worst frame ${worst.toFixed(1)} ms`;
    $("#stressBtn").disabled = false; log("Stress test:", fps.toFixed(1), "fps");
  })(performance.now());
};

/* timer accuracy */
$("#timerBtn").onclick = async () => {
  $("#timerOut").textContent = "Measuring…";
  const drift = [];
  for (let i = 0; i < 10; i++) { const t = performance.now(); await new Promise(r => setTimeout(r, 10)); drift.push(performance.now() - t - 10); }
  const deltas = new Set(); let prev = performance.now();
  for (let i = 0; i < 20000 && deltas.size < 50; i++) { const n = performance.now(); if (n !== prev) { deltas.add(+(n - prev).toFixed(4)); prev = n; } }
  const res = Math.min(...deltas);
  const avg = drift.reduce((a, b) => a + b, 0) / drift.length;
  $("#timerOut").textContent = `setTimeout(10) drift: avg ${avg.toFixed(2)} ms, max ${Math.max(...drift).toFixed(2)} ms\nperformance.now() resolution: ~${res} ms`;
  log("Timer test done");
};

/* connection */
const showConn = () => {
  const c = navigator.connection || {};
  const info = { Online: navigator.onLine ? "yes" : "no", "Effective type": c.effectiveType, Downlink: c.downlink != null ? c.downlink + " Mbps" : null, RTT: c.rtt != null ? c.rtt + " ms" : null, "Data saver": c.saveData != null ? (c.saveData ? "on" : "off") : null, "Device memory": navigator.deviceMemory ? navigator.deviceMemory + " GB" : null, "CPU cores": navigator.hardwareConcurrency };
  $("#conn").innerHTML = Object.entries(info).map(([k, v]) => `<dt>${k}</dt><dd>${v ?? "n/a"}</dd>`).join("");
};
showConn();
addEventListener("online", () => { showConn(); log("Went online"); });
addEventListener("offline", () => { showConn(); log("Went offline"); });
navigator.connection?.addEventListener?.("change", showConn);

/* page audit */
$("#auditBtn").onclick = () => {
  const d = document, checks = [
    ["Has <title>", !!d.title.trim()],
    ["Has lang attribute", !!d.documentElement.lang],
    ["Has meta viewport", !!d.querySelector('meta[name="viewport"]')],
    ["Has meta description", !!d.querySelector('meta[name="description"]')?.content],
    ["Has favicon", !!d.querySelector('link[rel~="icon"]')],
    ["UTF-8 charset", d.characterSet === "UTF-8"],
    ["Exactly one <h1>", d.querySelectorAll("h1").length === 1],
    ["All images have alt", [...d.images].every(i => i.hasAttribute("alt"))],
    ["All inputs labelled", [...d.querySelectorAll("input:not([type=checkbox]),select,textarea")].every(i => i.labels?.length || i.getAttribute("aria-label") || i.placeholder)],
    ["All buttons have text", [...d.querySelectorAll("button")].every(b => b.textContent.trim() || b.getAttribute("aria-label"))],
    ["target=_blank links use rel=noopener", [...d.querySelectorAll('a[target="_blank"]')].every(a => /noopener|noreferrer/.test(a.rel))],
    ["No duplicate ids", (() => { const ids = [...d.querySelectorAll("[id]")].map(e => e.id); return new Set(ids).size === ids.length; })()],
    ["No inline event handlers", ![...d.querySelectorAll("*")].some(e => [...e.attributes].some(a => a.name.startsWith("on")))],
    ["DOM size < 1500 nodes", d.querySelectorAll("*").length < 1500],
    ["No mixed content", ![...d.querySelectorAll("[src],[href]")].some(e => (e.src || e.href || "").startsWith("http:"))]
  ];
  const pass = checks.filter(c => c[1]).length;
  $("#auditOut").innerHTML = checks.map(([n, ok]) => `<li>${n.replace(/</g, "&lt;")}<span class="${ok ? "ok" : "bad"}">${ok ? "PASS" : "FAIL"}</span></li>`).join("") + `<li><b>Score</b><b>${pass}/${checks.length}</b></li>`;
  log("Page audit:", `${pass}/${checks.length}`);
};

/* storage speed */
$("#storeBtn").onclick = async () => {
  const out = [], data = "x".repeat(1024 * 1024), time = async f => { const t = performance.now(); await f(); return (performance.now() - t).toFixed(1) + " ms"; };
  $("#storeOut").textContent = "Running…";
  try { out.push(`localStorage   write ${await time(() => localStorage.setItem("_speed", data))}  read ${await time(() => localStorage.getItem("_speed"))}`); localStorage.removeItem("_speed"); } catch (e) { out.push("localStorage   failed: " + e.name); }
  try {
    const db = await new Promise((res, rej) => { const r = indexedDB.open("speedtest", 1); r.onupgradeneeded = () => r.result.createObjectStore("s"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const tx = (mode, f) => new Promise((res, rej) => { const t = db.transaction("s", mode); const rq = f(t.objectStore("s")); t.oncomplete = () => res(rq.result); t.onerror = () => rej(t.error); });
    out.push(`IndexedDB      write ${await time(() => tx("readwrite", s => s.put(data, "k")))}  read ${await time(() => tx("readonly", s => s.get("k")))}`);
    db.close(); indexedDB.deleteDatabase("speedtest");
  } catch (e) { out.push("IndexedDB      failed: " + (e?.name || e)); }
  try {
    const root = await navigator.storage.getDirectory(), fh = await root.getFileHandle("speed.bin", { create: true });
    out.push(`OPFS           write ${await time(async () => { const w = await fh.createWritable(); await w.write(data); await w.close(); })}  read ${await time(async () => (await fh.getFile()).text())}`);
    await root.removeEntry("speed.bin");
  } catch (e) { out.push("OPFS           failed: " + (e?.name || e)); }
  try { const e = await navigator.storage.estimate(); out.push(`Quota: ${(e.usage / 1048576).toFixed(1)} MB used of ${(e.quota / 1073741824).toFixed(1)} GB`); } catch {}
  $("#storeOut").textContent = out.join("\n"); log("Storage speed test done");
};

/* benchmark */
$("#benchBtn").onclick = () => {
  $("#benchOut").textContent = "Running…";
  setTimeout(() => {
    const r = {};
    let t = performance.now(); let x = 0; for (let i = 0; i < 5e6; i++) x += Math.sqrt(i); r["5M sqrt loop"] = performance.now() - t;
    t = performance.now(); const a = Array.from({ length: 2e5 }, () => Math.random()).sort((p, q) => p - q); r["Sort 200k numbers"] = performance.now() - t;
    t = performance.now(); JSON.parse(JSON.stringify(Array.from({ length: 5e4 }, (_, i) => ({ i, s: "x" + i })))); r["JSON 50k objects"] = performance.now() - t;
    t = performance.now(); const d = document.createElement("div"); for (let i = 0; i < 5000; i++) d.appendChild(document.createElement("span")); r["Create 5k DOM nodes"] = performance.now() - t;
    $("#benchOut").textContent = Object.entries(r).map(([k, v]) => `${k.padEnd(22)} ${v.toFixed(1)} ms`).join("\n") + (x && a.length ? "" : "");
    log("Benchmark done");
  }, 30);
};

/* network latency */
$("#pingBtn").onclick = async () => {
  const targets = { "GitHub API": "https://api.github.com/zen", "This site": location.origin && location.protocol.startsWith("http") ? location.href.split("#")[0] + "?ping=" : null };
  $("#pingOut").textContent = "";
  for (const [name, url] of Object.entries(targets)) {
    if (!url) { $("#pingOut").textContent += `${name.padEnd(12)} n/a (local file)\n`; continue; }
    const times = [];
    for (let i = 0; i < 3; i++) { const t = performance.now(); try { await fetch(url + (url.endsWith("=") ? Date.now() : ""), { cache: "no-store" }); times.push(performance.now() - t); } catch { times.push(NaN); } }
    const ok = times.filter(n => !Number.isNaN(n));
    $("#pingOut").textContent += `${name.padEnd(12)} ${ok.length ? `avg ${(ok.reduce((p, q) => p + q, 0) / ok.length).toFixed(0)} ms (${ok.map(n => n.toFixed(0)).join(", ")})` : "failed"}\n`;
  }
  log("Latency test done");
};

/* environment */
const env = {
  URL: location.href, Host: location.host || "(local file)", Browser: navigator.userAgent,
  Language: navigator.language, Screen: `${screen.width}×${screen.height} @${devicePixelRatio}x`,
  Viewport: `${innerWidth}×${innerHeight}`, "Time zone": Intl.DateTimeFormat().resolvedOptions().timeZone
};
$("#env").innerHTML = Object.keys(env).map(k => `<dt>${k}</dt><dd></dd>`).join("");
[...$("#env").querySelectorAll("dd")].forEach((dd, i) => dd.textContent = Object.values(env)[i]);

/* GitHub API */
$("#fetchBtn").onclick = async () => {
  const u = $("#user").value.trim(); $("#apiOut").textContent = "Loading…"; const t0 = performance.now();
  try {
    const r = await fetch(`https://api.github.com/users/${encodeURIComponent(u)}`);
    const j = await r.json();
    const ms = Math.round(performance.now() - t0);
    $("#apiOut").textContent = r.ok ? JSON.stringify({ login: j.login, name: j.name, public_repos: j.public_repos, followers: j.followers, created_at: j.created_at }, null, 2) + `\n\n${r.status} in ${ms} ms` : `HTTP ${r.status}: ${j.message}`;
    log("GitHub API", u, "→", r.status, ms + "ms");
  } catch (e) { $("#apiOut").textContent = "Error: " + e.message; log("GitHub API error:", e.message); }
};

/* localStorage */
const showLS = () => $("#lsOut").textContent = "Stored: " + (localStorage.getItem("testValue") ?? "(nothing)");
$("#lsSave").onclick = () => { localStorage.setItem("testValue", $("#lsIn").value); showLS(); log("Saved to localStorage"); };
$("#lsClear").onclick = () => { localStorage.removeItem("testValue"); showLS(); log("Cleared localStorage"); };
showLS();

/* UI */
const root = document.documentElement;
root.dataset.theme = localStorage.theme || "dark";
$("#themeBtn").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.theme = root.dataset.theme; log("Theme:", root.dataset.theme); };
let n = 0; $("#counterBtn").onclick = e => { e.target.textContent = `Clicks: ${++n}`; };
$("#accent").onchange = e => { root.style.setProperty("--accent", e.target.value); log("Accent:", e.target.value); };
addEventListener("error", e => log("ERROR:", e.message));
