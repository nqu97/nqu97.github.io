# Clauder

A search engine built in plain JavaScript, with its own name and design. It runs entirely in the browser and has no server: each search goes straight from the browser to open sources that allow cross-origin requests (CORS), and Clauder combines and shows the answers.

## Tabs and sources

| Tab | Source |
|---|---|
| All | Wikipedia (REST search + summary for the fact panel) and Clauder's own index of the sites in this repository |
| Images | Openverse (openly licensed, `mature=false`); Wikimedia Commons as a fallback |
| News | Hacker News (Algolia API) and Wikinews |
| Code | Stack Overflow and GitHub |
| Books | Open Library |
| Research | Crossref |

## Instant answers

Calculator (own parser, no `eval`), units, currency (Frankfurter / ECB), weather (Open-Meteo), time in a city, definitions (Wiktionary), countdowns, colours, coin, dice, random numbers, passwords and UUIDs (made locally with `crypto.getRandomValues`).

## Own ranking

`engine.js` builds a BM25 index from `../search-index.json` (title weighted 4×, description 2×, text 1×). Each query word is expanded with prefixes, Swedish compound words and one-letter typos. An exact phrase doubles the score. The same index gives "Did you mean" when nothing matches.

## Other features

- Suggestions while typing (history, Wikipedia titles, sites here).
- `!shortcuts` such as `!gh`, `!w`, `!so`, `!osm` and `!mdn`.
- Shareable URLs (`?q=…&t=images`) and working back/forward.
- `opensearch.xml`, so browsers can add Clauder as a search engine.
- SV/EN and light/dark mode.

## Privacy and security

- No cookies or tracking. History is kept only in `localStorage`, and can be turned off or cleared.
- `referrer` is off.
- A Content-Security-Policy limits scripts to the site itself and network calls to the listed APIs.
- All external text is escaped or stripped before it is shown.
- Links are allowed only over http(s).

Clauder is a personal hobby project.
