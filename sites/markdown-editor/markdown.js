/* A small, safe markdown parser written for practice.
   Everything is HTML-escaped first, so text can never inject tags.
   Supports: headings, paragraphs, **bold**, *italic*, ~~strike~~, `code`, fenced code blocks,
   links, images, autolinks, block quotes, ordered/unordered/task lists (nested by indent),
   tables with alignment, horizontal rules and hard line breaks (two trailing spaces). */
(function(){
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const safeUrl = u => {
    const url = u.trim().replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|#|\/|\.\/|\.\.\/)/i.test(url) || !/^[a-z][a-z0-9+.-]*:/i.test(url)) return esc(url);
    return "#"; // blocks javascript:, data: and other schemes
  };
  const slug = t => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^\wÀ-ɏ -]/g, "").trim().replace(/\s+/g, "-");

  function inline(src){
    // finished HTML fragments (code spans, links, images) are stashed as placeholders
    // so later emphasis rules can't touch their contents or attributes
    const stash = [];
    const keep = html => `\u0000${stash.push(html) - 1}\u0000`;
    let s = esc(src).replace(/`([^`]+)`/g, (_, c) => keep(`<code>${c}</code>`));
    s = s
      .replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt, u, t) => keep(`<img src="${safeUrl(u)}" alt="${alt}"${t ? ` title="${t}"` : ""} loading="lazy">`))
      .replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, txt, u, t) => keep(`<a href="${safeUrl(u)}"${t ? ` title="${t}"` : ""}${/^https?:/i.test(u) ? ' target="_blank" rel="noopener noreferrer"' : ""}>`) + txt + keep("</a>"))
      .replace(/(^|[\s(])(https?:\/\/[^\s<)\u0000]+)/g, (_, pre, u) => pre + keep(`<a href="${safeUrl(u)}" target="_blank" rel="noopener noreferrer">${u}</a>`))
      .replace(/\*\*([^*]+)\*\*|__([^_]+)__/g, (_, a, b) => `<strong>${a ?? b}</strong>`)
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)|(^|[^_\w])_([^_\s][^_]*?)_(?!\w)/g, (m, p1, a, p2, b) => `${p1 ?? p2}<em>${a ?? b}</em>`)
      .replace(/~~([^~]+)~~/g, "<del>$1</del>")
      .replace(/ {2,}$/gm, "<br>");
    for (let n = 0; n < 3 && s.includes("\u0000"); n++) s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[+i]); // links can contain stashed code
    return s;
  }

  function parse(md){
    const lines = md.replace(/\r\n?/g, "\n").replace(/\t/g, "    ").split("\n");
    const out = [], toc = [];
    let i = 0;
    const isBlank = l => !l.trim();
    const listRe = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
    const startsBlock = l => /^(#{1,6}\s|```|~~~|>|\s*([-*_]\s*){3,}$)/.test(l) || listRe.test(l);

    while (i < lines.length) {
      const line = lines[i];
      if (isBlank(line)) { i++; continue; }

      // fenced code
      let m = line.match(/^(```|~~~)\s*([\w+-]*)/);
      if (m) {
        const fence = m[1], lang = m[2], body = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(fence)) body.push(lines[i++]);
        i++;
        out.push(`<pre><code${lang ? ` class="language-${esc(lang)}"` : ""}>${esc(body.join("\n"))}</code></pre>`);
        continue;
      }
      // heading
      m = line.match(/^(#{1,6})\s+(.*?)\s*#*$/);
      if (m) {
        const lvl = m[1].length, html = inline(m[2]);
        let id = slug(html) || "section", n = 1; while (toc.some(t => t.id === id)) id = `${slug(html)}-${++n}`;
        toc.push({ lvl, id, text: html.replace(/<[^>]+>/g, "") });
        out.push(`<h${lvl} id="${id}">${html}</h${lvl}>`); i++; continue;
      }
      // horizontal rule
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { out.push("<hr>"); i++; continue; }
      // block quote (recursive)
      if (/^>/.test(line)) {
        const body = [];
        while (i < lines.length && !isBlank(lines[i]) && (/^>/.test(lines[i]) || !startsBlock(lines[i]))) body.push(lines[i++].replace(/^>\s?/, ""));
        out.push(`<blockquote>${parse(body.join("\n")).html}</blockquote>`); continue;
      }
      // table: header row, then a separator row like |---|:--:|
      if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[i + 1])) {
        const cells = r => r.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
        const head = cells(line), align = cells(lines[i + 1]).map(c => c.startsWith(":") && c.endsWith(":") ? "center" : c.endsWith(":") ? "right" : c.startsWith(":") ? "left" : "");
        i += 2; const rows = [];
        while (i < lines.length && lines[i].includes("|") && !isBlank(lines[i])) rows.push(cells(lines[i++]));
        const td = (tag, c, k) => `<${tag}${align[k] ? ` style="text-align:${align[k]}"` : ""}>${inline(c ?? "")}</${tag}>`;
        out.push(`<div class="table"><table><thead><tr>${head.map((c, k) => td("th", c, k)).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${head.map((_, k) => td("td", r[k], k)).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      // lists (nesting by indentation)
      if (listRe.test(line)) {
        const block = [];
        while (i < lines.length && (listRe.test(lines[i]) || (!isBlank(lines[i]) && /^\s{2,}/.test(lines[i])) || (isBlank(lines[i]) && i + 1 < lines.length && listRe.test(lines[i + 1])))) block.push(lines[i++]);
        out.push(renderList(block));
        continue;
      }
      // paragraph
      const para = [];
      while (i < lines.length && !isBlank(lines[i]) && !startsBlock(lines[i]) && !(lines[i].includes("|") && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] || ""))) para.push(lines[i++]);
      out.push(`<p>${inline(para.join("\n"))}</p>`);
    }
    return { html: out.join("\n"), toc };
  }

  function renderList(block){
    const items = []; // {indent, ordered, start, text}
    const listRe = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
    for (const l of block) {
      const m = l.match(listRe);
      if (m) items.push({ indent: m[1].length, ordered: /\d/.test(m[2]), start: parseInt(m[2]), text: m[3] });
      else if (items.length && l.trim()) items[items.length - 1].text += "\n" + l.trim();
    }
    let k = 0;
    const build = indent => {
      const first = items[k], tag = first.ordered ? "ol" : "ul";
      let html = `<${tag}${first.ordered && first.start !== 1 ? ` start="${first.start}"` : ""}>`;
      // a bullet list followed by a numbered list at the same depth becomes two lists
      while (k < items.length && items[k].indent >= indent && !(items[k].indent === indent && items[k].ordered !== first.ordered)) {
        const it = items[k++];
        let text = it.text, box = "";
        const t = text.match(/^\[([ xX])\]\s+(.*)$/s);
        if (t) { box = `<input type="checkbox" disabled${t[1] !== " " ? " checked" : ""}> `; text = t[2]; }
        let inner = box ? `<label>${box}${inline(text)}</label>` : inline(text);
        if (k < items.length && items[k].indent > it.indent) inner += build(items[k].indent);
        html += `<li${box ? ' class="task"' : ""}>${inner}</li>`;
      }
      return html + `</${tag}>`;
    };
    let html = "";
    while (k < items.length) html += build(items[k].indent);
    return html;
  }

  window.Markdown = { parse, inline, escape: esc };
})();
