# Site editor

Design websites with Bootstrap by drag and drop: blocks, templates, themes, several sites, and download each site as a ZIP, EN/SV

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/site-editor/

## Notes

- What it is: a drag-and-drop website builder on Bootstrap 5.3. Version 2 adds multi-page sites (one .html per page, page title/description/favicon for SEO), 23 blocks (video, image slider, logo strip, steps, newsletter, big quote, divider, custom HTML that is sanitised), block settings (background incl. gradient, spacing, alignment, show on desktop/mobile only, anchor id), rich text formatting and switching text type, link targets, image shapes, duplicate elements, a site check (alt text, empty links, heading order, descriptions), statistics, code view, JSON backup/import (sanitised), keyboard shortcuts, zoom and a preview that is drawn at the real device width and scaled to fit any screen, and more theme options (heading font, text size, button style, smooth scroll, extra CSS). 15 blocks (navbar, heroes, features, about, gallery, numbers, pricing, testimonials, team, news, FAQ accordion, call to action, contact form, footer) dragged onto the page or clicked in; reorder in the page or in the structure list; click any text to edit it in place; replace images (upload), edit links and alt text. Six templates with live thumbnails, theme (colour, font, rounding, dark site), several sites saved in the browser, undo/redo, desktop/tablet/mobile preview, preview in a new tab, and a ZIP download per site (index.html, theme CSS, Bootstrap files, README) that works offline. EN/SV, light/dark editor.
- Bootstrap 5.3.9 is vendored in vendor/ with its MIT licence. The ZIP is written by a small built-in ZIP writer (zip.js, stored files).
- Version 3: SEO per page (title, description, keywords, robots/noindex, share image) and per site (web address → canonical and og:url, author, language, theme-color), with a live Google-style result and share-card preview and length checks. Text types H1–H6, paragraph, lead, quote, small text and div. An element style panel with Bootstrap utilities: size (fs/display), weight, colour (theme or own colour), alignment, letter case, line height, letter spacing, space above/below, opacity, italic, button style and size, image width and lazy loading, plus id, CSS classes, inline style (cleaned) and tooltip.
- What I'm practicing: iframe editing with srcdoc, contenteditable, HTML5 drag and drop, undo stacks, generating files and ZIPs in the browser.
- What to try next: multiple pages per site, custom CSS per block, publishing to GitHub Pages.
