#!/usr/bin/env bash
# Create a new practice site from sites/_template and register it in sites/sites.json.
# Usage: scripts/new-site.sh <slug> "<Title>" ["Description"] ["tag1,tag2"]
set -euo pipefail
cd "$(dirname "$0")/.."

slug="${1:-}"; title="${2:-}"; desc="${3:-A practice site.}"; tags="${4:-}"
if [[ -z "$slug" || -z "$title" ]]; then
  echo "Usage: $0 <slug> \"<Title>\" [\"Description\"] [\"tag1,tag2\"]" >&2; exit 1
fi
if [[ ! "$slug" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
  echo "Slug must be lowercase letters, digits and dashes (e.g. landing-page)." >&2; exit 1
fi
dir="sites/$slug"
[[ -e "$dir" ]] && { echo "$dir already exists." >&2; exit 1; }

cp -r sites/_template "$dir"
python3 - "$dir" "$slug" "$title" "$desc" "$tags" <<'PY'
import json, sys, pathlib, datetime, html
d, slug, title, desc, tags = sys.argv[1:]
for f in pathlib.Path(d).iterdir():
    t = f.read_text(encoding="utf-8")
    esc = html.escape if f.suffix == ".html" else (lambda s: s)
    t = t.replace("{{TITLE}}", esc(title)).replace("{{DESCRIPTION}}", esc(desc)).replace("{{SLUG}}", slug)
    f.write_text(t, encoding="utf-8")
p = pathlib.Path("sites/sites.json")
data = json.loads(p.read_text(encoding="utf-8"))
data.append({"slug": slug, "title": title, "description": desc,
             "tags": [t.strip() for t in tags.split(",") if t.strip()],
             "status": "in progress", "created": datetime.date.today().isoformat()})
p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
PY
echo "Created $dir — open sites/$slug/index.html. It shows up in the web on the home page and in the list at /sites/."

# keep the hub full-text search up to date
python3 "$(dirname "$0")/build-search-index.py" >/dev/null 2>&1 || true
