# Practice sites

Each practice site lives in its own folder here, so every project stays separate and easy to find.

```
sites/
├── index.html        ← overview of all sites (https://nqu97.github.io/sites/)
├── sites.json        ← list of sites shown on the overview
├── _template/        ← starting point copied for every new site
└── <slug>/           ← one folder per site
    ├── index.html
    ├── style.css
    ├── script.js
    └── README.md     ← what the site is, status and notes
```

## Create a new site

```bash
scripts/new-site.sh landing-page "Landing page" "Practicing hero sections and CTAs" "html,css"
```

This copies `_template/` to `sites/landing-page/`, fills in the title and description, and adds it to `sites.json` so it shows up on the overview page.

## Conventions

- Folder names (slugs) are lowercase with dashes: `todo-app`, `css-grid-gallery`.
- Each site is self-contained: only link to files inside its own folder (shared assets can go in `sites/_shared/` later if needed).
- Use relative paths (`style.css`, not `/style.css`) so sites work both locally and on GitHub Pages.
- Update `status` in `sites.json` (`in progress`, `done`, `paused`) as you go.
- Test locally with `python3 -m http.server` from the repo root, then open http://localhost:8000/sites/.
