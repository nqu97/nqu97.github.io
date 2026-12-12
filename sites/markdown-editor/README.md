# Markdown editor

Practice markdown editor: live preview, toolbar and shortcuts, several documents, import/export

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/markdown-editor/

## Notes

- What I'm practicing: writing a small markdown parser by hand (`markdown.js`), keeping it safe (all text is escaped first and only http/https/mailto/relative links are allowed), editing a `<textarea>` with `setRangeText` (toolbar, shortcuts, list continuation, Tab indent), several documents in `localStorage`, scroll sync, import/export with Blob downloads, and print styles.
- Shortcuts: Ctrl+B bold, Ctrl+I italic, Ctrl+K link, Ctrl+E code, Tab/Shift+Tab indent, Alt+N new document.
- What to try next: syntax highlighting, footnotes, a table of contents, find & replace, cloud sync.
