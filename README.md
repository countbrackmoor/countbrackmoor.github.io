# gorgon.live

Personal landing page and project hub, served via GitHub Pages at [gorgon.live](https://gorgon.live).

---

## Contents

| File | Purpose |
|---|---|
| `index.html` | Landing page — card templates + `TOOLS` manifest + render script |
| `medusa.png` | Caravaggio's *Medusa* (c. 1597, Uffizi) — circular crop, transparent background |
| `nav.js` | Optional site-wide nav bar injected into project sub-repos |

---

## nav.js

Project repos hosted as GitHub Pages subdirectories can load `nav.js` to show a slim `← gorgon.live` bar at the top. It appears only when served under the domain — loading a tool file locally does nothing, no errors. If a tool has its own sticky bar, `nav.js` detects the bar's height and nudges the tool's bar down automatically.

To add it to a project, place these lines immediately before `</body>`:

```html
<script src="../nav.js" onerror="void 0"></script>
<script>
// Adjust any sticky/fixed tool bar for the gorgon nav height
(function () {
  var gnav = document.getElementById('gorgon-nav');
  var toolbar = document.querySelector('.your-toolbar-class');
  if (gnav && toolbar) toolbar.style.top = gnav.offsetHeight + 'px';
}());
</script>
```

---

## Hub layout (manifest)

Cards are not placed by hand. A `TOOLS` array at the top of the `<script>` in `index.html` lists every tool with its `section` (`productivity` | `games`), `order`, `status` (`active` | `archived`), optional `badge` (`New` | `Updated` | `Beta`) and, for games, `tier` (`featured` | `standard`). Each card's markup lives in a `<template id="tpl-[id]">` block; the script clones active cards into their section.

- **Add a tool:** add a `<template id="tpl-[id]">` with the card, plus a manifest entry.
- **Feature a game:** `tier: 'featured'` renders its large card (`tpl-[id]`) above the games grid with a "Featured" badge. `tier: 'standard'` renders its small card (`tpl-[id]-small`) in the grid. A game without a small template falls back to its large card. Currently featured: GTA 6 Field Guide.
- **Archive a tool:** set `status: 'archived'` and `archived: 'YYYY-MM'`. It moves to a collapsed Archive section at the bottom as a compact row, under a "likely not maintained" notice. The tool itself stays live at its URL. The section only appears once something is archived.

---

## Projects

### Productivity Apps

| Repo | Live URL | Description |
|---|---|---|
| [theSystem](https://github.com/countbrackmoor/theSystem) | [gorgon.live/theSystem/](https://gorgon.live/theSystem/) | Solo Leveling–inspired self-improvement tracker — daily quests, five stats, penalties |
| [rank](https://github.com/countbrackmoor/rank) | [gorgon.live/rank/](https://gorgon.live/rank/) | Pairwise comparison prioritizer — stack-rank any list head-to-head |
| [office-tracker](https://github.com/countbrackmoor/office-tracker) | [gorgon.live/office-tracker/](https://gorgon.live/office-tracker/) | Hybrid work attendance tracker with overlapping requirement periods |
| [pact](https://github.com/countbrackmoor/pact) | [gorgon.live/pact/](https://gorgon.live/pact/) | Personal contract builder — sign, seal (SHA-256), track, amend with cooling-off, print to PDF |

### Game Apps

| Repo | Live URL | Description |
|---|---|---|
| [gta6-field-guide](https://github.com/countbrackmoor/gta6-field-guide) | [gorgon.live/gta6-field-guide/](https://gorgon.live/gta6-field-guide/) | GTA 6 fan reference — RDR2-style controls and systems, PS/Xbox and control-scheme toggles *(Featured)* |
| [horrifiedTool](https://github.com/countbrackmoor/horrifiedTool) | [gorgon.live/horrifiedTool/](https://gorgon.live/horrifiedTool/) | New player toolkit for Horrified: D&D — 11 modules, persistent pace tracker |
| [NMS-guide-tool](https://github.com/countbrackmoor/NMS-guide-tool) | [gorgon.live/NMS-guide-tool/](https://gorgon.live/NMS-guide-tool/) | No Man's Sky Traveller's Codex — seven-module fan reference (Beacon/Voyagers era) |

### Archived

Listed in the hub's Archive section as likely unmaintained; still live at their URLs.

| Repo | Live URL | Description | Archived |
|---|---|---|---|
| [OneSpan--Span-Labeling-Tool](https://github.com/countbrackmoor/OneSpan--Span-Labeling-Tool) | [gorgon.live/OneSpan--Span-Labeling-Tool/](https://gorgon.live/OneSpan--Span-Labeling-Tool/) | Span labeling annotation server for NLP datasets (FastAPI backend, Kubeflow/JupyterLab) | 2026-11 |
| [playlistur](https://github.com/countbrackmoor/playlistur) | [gorgon.live/playlistur/](https://gorgon.live/playlistur/) | YouTube playlist builder via undocumented `watch_videos?video_ids=` endpoint — no OAuth | 2026-11 |
| [pokemon-team-builder](https://github.com/countbrackmoor/pokemon-team-builder) | [gorgon.live/pokemon-team-builder/](https://gorgon.live/pokemon-team-builder/) | PokéTeamer — type coverage and matchup analysis for Shield and Scarlet | 2026-11 |
| [palworld-planner](https://github.com/countbrackmoor/palworld-planner) | [gorgon.live/palworld-planner/](https://gorgon.live/palworld-planner/) | Adjustable Palworld 1.0 base planner — roles, unlocks, carry list, material totals | 2026-11 |

---

## Stack

Pure HTML/CSS/JS. No framework, no build step. Fonts via Google Fonts CDN. Each project repo is independently deployable as a static site.
