/* Password strength estimator, written for practice.
   Same idea as zxcvbn: find cheap patterns, give each a guess count, and pick the cheapest way to cover the
   whole password with a little dynamic programming. Simplified, so treat results as estimates. */
(function(){
  const W = window.WORDLISTS;
  // ranked dictionaries: word → rank
  const DICTS = {};
  for (const [name, list] of Object.entries(W)) { const m = new Map(); list.forEach((w, i) => { const k = w.toLowerCase(); if (!m.has(k)) m.set(k, i + 1); }); DICTS[name] = m; }
  const L33T = { "4": "a", "@": "a", "8": "b", "(": "c", "3": "e", "6": "g", "1": "i", "!": "i", "|": "l", "0": "o", "$": "s", "5": "s", "7": "t", "+": "t", "2": "z", "%": "x" };
  const ROWS = ["`1234567890-=", "qwertyuiop[]\\", "asdfghjkl;'", "zxcvbnm,./", "1qaz2wsx3edc4rfv5tgb6yhn7ujm8ik,9ol.0p;/", "qazwsxedcrfvtgbyhnujmikolp"];
  const MIN_LEN = { dictionary: 3, spatial: 4, sequence: 3, repeat: 3 };

  const nCk = (n, k) => { if (k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  function caseVariations(word){
    if (word === word.toLowerCase()) return 1;
    if (/^[A-Z][^A-Z]+$/.test(word) || /^[^A-Z]+[A-Z]$/.test(word) || word === word.toUpperCase()) return 2;
    const up = [...word].filter(c => /[A-Z]/.test(c)).length, low = [...word].filter(c => /[a-z]/.test(c)).length;
    let v = 0; for (let i = 1; i <= Math.min(up, low); i++) v += nCk(up + low, i);
    return Math.max(2, v);
  }

  function dictionaryMatches(pw){
    const out = [], lower = pw.toLowerCase();
    // un-l33t version (one substitution table; good enough for practice)
    const unl33t = [...lower].map(c => L33T[c] || c).join("");
    for (let i = 0; i < pw.length; i++) for (let j = i + MIN_LEN.dictionary; j <= pw.length; j++) {
      const token = pw.slice(i, j), low = lower.slice(i, j), sub = unl33t.slice(i, j), rev = [...low].reverse().join("");
      for (const [dname, dict] of Object.entries(DICTS)) {
        const tries = [[low, 1, ""], [rev, 2, "reversed"], [sub, sub !== low ? 2 ** Math.min(4, [...low].filter((c, k) => c !== sub[k]).length) : 0, "l33t"]];
        for (const [w, mult, how] of tries) {
          if (!mult || !dict.has(w)) continue;
          const rank = dict.get(w);
          out.push({ type: "dictionary", i, j, token, guesses: Math.max(rank, 1) * caseVariations(token) * mult, info: `${dname === "passwords" ? "common password" : dname === "names" ? "common name" : dname === "swedish" ? "Swedish word" : "English word"}${how ? ` (${how})` : ""}`, rank, dname });
        }
      }
    }
    return out;
  }
  function spatialMatches(pw){
    const out = [], low = pw.toLowerCase();
    for (let i = 0; i < low.length; i++) for (let j = low.length; j >= i + MIN_LEN.spatial; j--) {
      const t = low.slice(i, j);
      if (ROWS.some(r => r.includes(t) || [...r].reverse().join("").includes(t))) { out.push({ type: "spatial", i, j, token: pw.slice(i, j), guesses: 40 * t.length * caseVariations(pw.slice(i, j)), info: "keyboard pattern" }); break; }
    }
    return out;
  }
  function sequenceMatches(pw){
    const out = [];
    for (let i = 0; i < pw.length - 1; ) {
      const d = pw.charCodeAt(i + 1) - pw.charCodeAt(i);
      if (Math.abs(d) !== 1) { i++; continue; }
      let j = i + 1; while (j < pw.length && pw.charCodeAt(j) - pw.charCodeAt(j - 1) === d) j++;
      if (j - i >= MIN_LEN.sequence) {
        const t = pw.slice(i, j), base = /^[0-9]+$/.test(t) ? 10 : /^[a-z]+$/.test(t) ? 26 : 52;
        out.push({ type: "sequence", i, j, token: t, guesses: (/^(a|1|z|9)/i.test(t) ? 4 : base) * t.length * (d < 0 ? 2 : 1), info: d > 0 ? "sequence" : "reverse sequence" });
      }
      i = j;
    }
    return out;
  }
  function repeatMatches(pw, estimate){
    const out = [], re = /(.+?)\1+/g; let m;
    while ((m = re.exec(pw))) {
      if (m[0].length < MIN_LEN.repeat) continue;
      const base = m[1], count = m[0].length / base.length;
      out.push({ type: "repeat", i: m.index, j: m.index + m[0].length, token: m[0], guesses: estimate(base).guesses * count, info: `“${base}” repeated ${count}×` });
    }
    return out;
  }
  function dateMatches(pw){
    const out = [], yr = /(19[0-9]{2}|20[0-3][0-9])/g; let m;
    while ((m = yr.exec(pw))) out.push({ type: "date", i: m.index, j: m.index + 4, token: m[0], guesses: 130, info: "year" });
    const dt = /(?<!\d)((?:0?[1-9]|[12]\d|3[01])[-./]?(?:0?[1-9]|1[0-2])[-./]?(?:\d{2}|19\d{2}|20\d{2})|(?:19\d{2}|20\d{2})[-./]?(?:0?[1-9]|1[0-2])[-./]?(?:0?[1-9]|[12]\d|3[01]))(?!\d)/g;
    while ((m = dt.exec(pw))) if (m[0].length >= 6) out.push({ type: "date", i: m.index, j: m.index + m[0].length, token: m[0], guesses: 365 * 130, info: "date" });
    return out;
  }
  function cardinality(pw){
    let c = 0;
    if (/[a-z]/.test(pw)) c += 26; if (/[A-Z]/.test(pw)) c += 26; if (/[0-9]/.test(pw)) c += 10;
    if (/[^a-zA-Z0-9\sÀ-ɏ]/.test(pw)) c += 33; if (/\s/.test(pw)) c += 1; if (/[À-ɏ]/.test(pw)) c += 20;
    return Math.max(c, 10);
  }

  function estimate(pw){
    if (!pw) return { guesses: 0, log10: 0, score: 0, sequence: [] };
    const n = pw.length, card = cardinality(pw);
    const matches = [...dictionaryMatches(pw), ...spatialMatches(pw), ...sequenceMatches(pw), ...dateMatches(pw)];
    if (n <= 40) matches.push(...repeatMatches(pw, s => s === pw ? { guesses: card ** s.length } : estimate(s)));
    // dynamic programming over positions in log10 space: best[k] = cheapest way to cover pw[0..k)
    const best = Array(n + 1).fill(Infinity), back = Array(n + 1).fill(null), parts = Array(n + 1).fill(0);
    best[0] = 0;
    const SEG_PENALTY = Math.log10(4); // each extra piece costs a little: the attacker must also guess how pieces combine
    for (let k = 1; k <= n; k++) {
      // brute force a single character
      let v = best[k - 1] + Math.log10(card) + (back[k - 1]?.type === "bruteforce" ? 0 : SEG_PENALTY);
      best[k] = v; back[k] = { type: "bruteforce", i: k - 1, j: k, token: pw[k - 1], guesses: card }; parts[k] = parts[k - 1] + 1;
      for (const m of matches) if (m.j === k) {
        const c = best[m.i] + Math.log10(Math.max(m.guesses, 1)) + SEG_PENALTY;
        if (c < best[k]) { best[k] = c; back[k] = m; parts[k] = parts[m.i] + 1; }
      }
    }
    // rebuild the sequence, merging neighbouring brute-force characters
    const seq = []; let k = n;
    while (k > 0) { const m = back[k]; if (m.type === "bruteforce" && seq[0]?.type === "bruteforce") { seq[0].i = m.i; seq[0].token = m.token + seq[0].token; seq[0].guesses *= card; } else seq.unshift({ ...m }); k = m.i; }
    for (const s of seq) if (s.type === "bruteforce") s.info = `${s.token.length} random-looking character${s.token.length > 1 ? "s" : ""}`;
    const log10 = Math.max(0, best[n]);
    let score = log10 < 3 ? 0 : log10 < 6 ? 1 : log10 < 8 ? 2 : log10 < 10 ? 3 : 4;
    if (n < 8) score = Math.min(score, 1);       // very short passwords are weak no matter what
    else if (n < 10) score = Math.min(score, 2);
    return { guesses: 10 ** log10, log10, score, sequence: seq, card };
  }

  const SCENARIOS = [
    ["Online, with rate limiting", "a website that blocks after a few tries", 100 / 3600],
    ["Online, no rate limiting", "an attacker hammering a login form", 10],
    ["Offline, slow hash", "a stolen database protected with bcrypt or similar", 1e4],
    ["Offline, fast hash", "a stolen database with a fast hash and many GPUs", 1e10]
  ];
  function humanTime(seconds){
    if (seconds < 1) return "instantly";
    const units = [["second", 1], ["minute", 60], ["hour", 3600], ["day", 86400], ["month", 2629800], ["year", 31557600], ["century", 3155760000]];
    let [name, size] = units[0];
    for (const u of units) if (seconds >= u[1]) [name, size] = u;
    const v = Math.round(seconds / size);
    if (name === "century") return v >= 1e6 ? `${(v / 1e6).toLocaleString("en-US", { maximumFractionDigits: 0 })} million centuries` : `${v.toLocaleString("en-US")} ${v === 1 ? "century" : "centuries"}`;
    return `${v} ${name}${v === 1 ? "" : "s"}`;
  }
  function crackTimes(log10){
    return SCENARIOS.map(([name, desc, rate]) => { const secLog = log10 - Math.log10(rate); return { name, desc, text: secLog > 17.6 ? "longer than the age of the universe" : humanTime(10 ** secLog), seconds: 10 ** secLog }; });
  }

  function feedback(pw, r){
    const tips = []; let warning = "";
    const seq = r.sequence, has = t => seq.some(s => s.type === t);
    const dict = seq.filter(s => s.type === "dictionary");
    if (dict.some(d => d.dname === "passwords" && d.rank <= 100) && dict.length === 1 && seq.length <= 2) warning = "This is one of the most common passwords. It will be guessed almost immediately.";
    else if (dict.some(d => d.dname === "passwords")) warning = "Contains a very common password.";
    else if (has("spatial")) warning = "Keyboard patterns like qwerty or asdf are easy to guess.";
    else if (has("sequence")) warning = "Sequences like abc or 1234 are easy to guess.";
    else if (has("repeat")) warning = "Repeats like aaa or abcabc are barely harder than the original.";
    else if (has("date")) warning = "Years and dates (birthdays!) are among the first things attackers try.";
    else if (dict.some(d => d.dname === "names")) warning = "Names are easy to guess, especially your own or family members'.";
    if (pw.length < 12) tips.push("Make it longer. Length matters more than anything else: aim for 14+ characters.");
    if (dict.length && dict.some(d => /l33t/.test(d.info))) tips.push("Swapping letters for look-alike symbols (@ for a, 0 for o) doesn't help much; attackers try that.");
    if (dict.length && dict.every(d => /^[A-Z]/.test(d.token) && d.token.slice(1) === d.token.slice(1).toLowerCase()) && /[A-Z]/.test(pw)) tips.push("A capital first letter is predictable. Capitalize somewhere unexpected, or just add length.");
    if (has("date")) tips.push("Avoid years and dates that are connected to you.");
    if (r.score < 3) tips.push("Try a passphrase: 4–6 random, unrelated words, e.g. from the generator below.");
    if (r.score >= 3 && !tips.length) tips.push("Good! Make sure you don't use it on any other site.");
    tips.push("Use a password manager so every site gets its own unique password.");
    if (r.score >= 3) tips.push("Turn on two-factor authentication where you can.");
    return { warning, tips };
  }

  window.Strength = { estimate, crackTimes, feedback, SCENARIOS };
})();
