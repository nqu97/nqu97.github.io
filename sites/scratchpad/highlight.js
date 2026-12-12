/* Tiny, safe syntax highlighter: escapes first, then wraps tokens in <span class="tok-…">.
   One pass with a combined regex so tokens never overlap. Good enough for snippets, not a real parser. */
(function(){
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const KW = {
    js: "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield",
    py: "and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield print self",
    bash: "if then else elif fi for while do done case esac in function return export local echo cd ls grep sed awk cat sudo git npm curl",
    sql: "select from where and or not insert into values update set delete create table drop alter join left right inner outer on group by order having limit as distinct null is like in between primary key",
    css: "important", json: "true false null", html: "", text: ""
  };
  const RULES = {
    comment: { js: /\/\/[^\n]*|\/\*[\s\S]*?\*\//, py: /#[^\n]*/, bash: /#[^\n]*/, sql: /--[^\n]*/, css: /\/\*[\s\S]*?\*\//, html: /<!--[\s\S]*?-->/ },
  };
  function highlight(code, lang){
    if (lang === "text" || !lang) return esc(code);
    if (lang === "html") { // comments, quoted values, tag names, attribute names
      return run(code, /(<!--[\s\S]*?-->)|("[^"]*"|'[^']*')|(?<=<\/?)([\w-]+)|([\w:-]+)(?==)/g, ["com", "str", "kw", "attr"]);
    }
    const kws = (KW[lang] || "").split(" ").filter(Boolean);
    const parts = [];
    const com = RULES.comment[lang];
    if (com) parts.push(`(${com.source})`); else parts.push("(\\u0000never\\u0000)");
    parts.push(`("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)`);          // strings
    parts.push(`(\\b\\d+(?:\\.\\d+)?\\b|#[0-9a-fA-F]{3,8}\\b)`);                                 // numbers / colours
    parts.push(kws.length ? `(\\b(?:${kws.join("|")})\\b)` : "(\\u0000never\\u0000)");           // keywords
    parts.push(lang === "css" ? `([\\w-]+)(?=\\s*:)` : `([A-Za-z_$][\\w$]*)(?=\\s*\\()`);         // property / function call
    return run(code, new RegExp(parts.join("|"), lang === "sql" ? "gi" : "g"), ["com", "str", "num", "kw", "fn"]);
  }
  // walk the matches once; text between matches and inside matches is escaped
  function run(code, re, classes){
    let out = "", last = 0, m;
    while ((m = re.exec(code))) {
      if (m[0] === "") { re.lastIndex++; continue; }
      out += esc(code.slice(last, m.index));
      const k = m.slice(1).findIndex(g => g !== undefined);
      out += `<span class="tok-${classes[k] || "kw"}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  // guess whether pasted text is code, and which language
  function guess(text){
    const t = text.trim();
    if (/^[\[{][\s\S]*[\]}]$/.test(t)) { try { JSON.parse(t); return "json"; } catch {} }
    if (/^\s*<(!doctype|html|div|span|p|a|ul|section|script|style|\w+)[\s>]/i.test(t)) return "html";
    if (/^\s*(select|insert|update|delete|create)\s/i.test(t)) return "sql";
    if (/^\s*(def |import |from \w+ import|class \w+:|print\()/m.test(t)) return "py";
    if (/^\s*(\$ |sudo |git |npm |cd |ls |echo |curl |#!\/)/m.test(t)) return "bash";
    if (/^[^{]*\{[^}]*:[^}]*;[^}]*\}/.test(t) && !/function|=>/.test(t)) return "css";
    if (/(const|let|var|function|=>|console\.|document\.)/.test(t) || /;\s*$/m.test(t)) return "js";
    return null;
  }
  window.Highlight = { highlight, guess, escape: esc };
})();
