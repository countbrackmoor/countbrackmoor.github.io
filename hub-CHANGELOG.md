# Changelog — countbrackmoor.github.io (gorgon.live hub)

All notable changes to the gorgon.live landing page and shared assets (nav.js, hub `index.html`, hero image, hub README).
Dates are approximate — reflect the session in which the change was made, not necessarily deployment.

The format is loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## 2026-12-22 (4.0.0 card)
### Changed
- GTA 6 card redone as a vintage postcard to match the guide's new default Vacation theme: "Greetings from Vice City" lettering (drawn as SVG paths, no extra fonts), sunset, palms, stamp and postmark, cream frame; title "Greetings from *Vice City*" with "A GTA 6 Guide"; new blurb and pills; small-card glyph is a postcard stamp. Manifest name "Greetings from Vice City". README and SUMMARY updated.

## 2026-12-22 (later)
### Removed
- Temporary `gta6/` forwarder: the guide repo is now renamed `gta6`, so its Pages site serves gorgon.live/gta6/ directly. `gta6-field-guide/` still forwards old links.

## 2026-12-22 — GTA 6 guide moved to /gta6/

### Changed
- GTA 6 guide repo renamed `countbrackmoor/gta6-field-guide` → `countbrackmoor/gta6`, so it now lives at `gorgon.live/gta6/`. Hub cards (`tpl-gta6`, `tpl-gta6-small`), README and SUMMARY point there.

### Added
- `gta6-field-guide/index.html`: forwards the old address to `/gta6/` (keeps `#section` links) and unregisters the old app's service worker.
- `gta6-field-guide/sw.js`: kill-switch worker for browsers still running the old one: clears `gta6-guide-2.x` caches, unregisters, sends open windows to `/gta6/`.

## 2026-12-03 — GTA 6 Field Guide featured; Horrified to a small card

### Added
- GTA 6 Field Guide (`countbrackmoor/gta6-field-guide`, `/gta6-field-guide/`) in the manifest: `order: 5`, `tier: 'featured'`.
- `tpl-gta6`: large card with an inline-SVG synthwave beach scene (sunset sky, striped sun, ocean glints, two layers of palm silhouettes). The sun halo breathes and the glints pulse (`g6-breathe`, `g6-glint`); both stop under `prefers-reduced-motion`. Pink `.g6-card-game` and `.g6-pills` accents, gold visual label.
- `tpl-gta6-small`: small card for when the guide isn't featured, with `.sc-gta6` pink-to-sunset radial gradient, an 80×80 glyph (striped sun on the horizon with a palm) and a breathing halo.
- `tpl-horrified-small`: small Horrified card with `.sc-horrified` purple radial gradient and a new 80×80 eye glyph (no image dependency).

### Changed
- Featured game is now the GTA 6 Field Guide. Horrified D&D Toolkit moved to `tier: 'standard'` (small card next to the Traveller's Codex); it stays active.
- README: GTA 6 Field Guide added to the Game Apps table; featured note updated.
- `SUMMARY.md`: eleventh module added (Page 1 counts and table, Contents, new Page 13); Page 10 hub status updated.

---

## 2026-11-28 — Featured tier, badges, first archive pass

### Added
- Manifest `tier` field for games: `featured` renders the large card (`tpl-[id]`) in `#sec-games-featured` with a "Featured" badge; `standard` renders a small card (`tpl-[id]-small`) in the new `#sec-games` small-card grid. Games without a small template fall back to the large card (console warning).
- Manifest `badge` field (`New` | `Updated` | `Beta`): gold corner label (`.card-badge`) on any active card. Pact marked `New`.
- `tpl-nms-small`: small Traveller's Codex card with a new 80×80 glyph (Atlas hex, stars, core) and `.sc-nms` cyan radial gradient. Its description lists the manuals and ends "and more" rather than "4 Manuals".

### Changed
- Horrified D&D Toolkit is the Featured game. NMS Traveller's Codex moved to a small card.
- Archived (2026-11): OneSpan, Playlistur, PokéTeamer, Palworld Base Planner. They now appear only as rows in the Archive section; all four tools stay live at their URLs and their repos are unchanged.
- Phone (≤700px): small-card visual band 160px → 120px.
- Template-without-manifest check ignores the `-small` suffix.
- Page height with the Archive closed: desktop 4,123px → 2,749px; phone 6,252px → 3,504px.
- README: tier/badge documented; Projects tables split into active and Archived.
- `SUMMARY.md`: Page 1 counts and manifest paragraph; module table marks archived; Page 2 ordering note; hub-status lines on Pages 6, 7, 10, 11, 12; Page 9 note on the NMS card.

---

## 2026-11-28 — Manifest-driven layout + Archive section

### Added
- `TOOLS` manifest (top of the hub `<script>`): one entry per tool with `id`, `section` (`productivity` | `games`), `status` (`active` | `archived`), `order`, `archived` (`YYYY-MM`), and `name`/`blurb` for the archive row. The manifest is now the single source of truth for which section a card appears in and in what order.
- Card markup moved into `<template id="tpl-[id]">` blocks after `/page`; a render script clones each active card into `#sec-productivity` or `#sec-games`.
- Archive section at the bottom of the page: collapsible `<details>`, closed by default, labelled `Archive · N`, hidden entirely while no tool is archived. Archived tools render as compact rows (36px glyph cloned from the card, name, one-line blurb, `Archived Mon YYYY` stamp, ↗ link) at reduced opacity, sorted most recently archived first. Notice: "Builds in this section are likely not maintained."
- Fallback eye glyph for archive rows when a card has no SVG/IMG art (currently NMS, which uses a canvas).
- Console warnings for a manifest entry without a template, a template without a manifest entry, or an unknown section. A render failure shows a reload message instead of a blank page.

### Changed
- NMS starfield canvas setup only runs if `#nmsCanvas` exists, so archiving NMS can't break the page.
- Custom-cursor hover growth now also applies to `<summary>` (the Archive toggle).
- README: new "Hub layout (manifest)" section; `index.html` row updated; added the missing The System row to the Productivity Apps table.

### Notes
- No visual change to the live hub: all ten tools are `active`. Before/after full-page renders at 1280px and 390px were pixel-identical.
- To archive a tool: set `status: 'archived'` and `archived: 'YYYY-MM'` in its manifest entry. To add a tool: add a `<template id="tpl-[id]">` and a manifest entry.

---

## 2026-11-28 — Pact 1.1.0 summary update

### Changed
- `SUMMARY.md` Page 8 (Pact): irrevocable articles added to the description and feature list. Tool changes are logged in `pact/CHANGELOG.md`.

---

## 2026-11-28 — Pact card

### Added
- Pact card at the end of the Productivity Apps grid (wax-red/parchment `.sc-pact` radial gradient, contract-sheet SVG glyph with signature stroke and wax seal, `// Self-Contract` label)
- README Productivity Apps row for `countbrackmoor/pact`
- `SUMMARY.md` Page 8 — Pact; game pages renumbered 9–12 and modules 7–10; module count nine → ten; The System page orphan-card note marked resolved

### Notes
- Productivity grid is now six cards — three full rows, no orphan.
- Tool changes are logged in `pact/CHANGELOG.md`.

---

## 2026-11-11 — Palworld planner accuracy pass

### Changed
- `SUMMARY.md` Page 11: unlock ladder description (16 entries, Lv 74 Paloxite gating), check dates, and a note on the accuracy fixes. The tool changes themselves are logged in `palworld-planner/CHANGELOG.md`.

---

## 2026-11-10 — Palworld Base Planner card

### Added
- Palworld Base Planner card in the Game Apps stack, after PokéTeamer (magenta `rgba(224,112,168)` accent, four linked base nodes SVG)
- Matching `.pb-*` CSS
- Hub README row for `palworld-planner`

### Changed
- Palworld card visual: replaced the four-base node diagram with an original sleepy-creature SVG (pink body, amber head frills, glowing lantern tail; unique `pb-` gradient and clip IDs, magenta accent kept)
- `SUMMARY.md`: eight to nine modules. Added Page 11 (Palworld Base Planner), a ninth row in the module table, a contents entry, and updated the game-app count (three to four)

### Noted
- `SUMMARY — gorgon.live.md` was not updated. It is a saved browser capture of a claude.ai artifact page (HTML shell and CSS, with an iframe pointing at a `_files/` folder that is not in the repo) and contains no module text

---

## 2026-06-20 — Sectioned hub + Horrified card

### Added
- "Productivity Apps" and "Game Apps" section labels with horizontal rules
- Horrified D&D Toolkit card in the Game Apps section (deep purple `#0c0012`, accent `rgba(148,60,220)`, animated beholder SVG with eight eyestalks and pulsing central eye)
- Stacked `project-cards` layout for Game Apps containing NMS Traveller's Codex and Horrified

### Changed
- Small cards reordered to: Rank → Office Tracker → OneSpan → Playlistur
- Hub README updated to reflect both section groupings and the new horrifiedTool entry

### Fixed
- Horrified card href corrected from `/horrified-dnd/` to `/horrifiedTool/` after repo name clarified

---

## 2026-06-13 — Rank card added

### Added
- Rank card in the small-cards grid with lime green (`#c8f72a`) radial gradient and custom SVG glyph (ranked rows + cycling pairwise comparison indicator)
- Matching `.sc-rank` CSS

### Changed
- Small-cards order set to: Rank → Office Tracker → OneSpan

---

## 2026-06-05 — Playlistur card + readability pass

### Added
- Playlistur card after the Rank card; red aesthetic to match the tool, playlist-rows + play-button SVG glyph

### Changed
- `--dim` lifted from `#4a4a44` → `#6e6e66` (project-card dark text)
- `--steel` lifted from `#7a7a72` → `#9a9a92`
- Medusa hero image `max-width` raised from `300px` → `375px`

### Fixed
- Playlistur card href corrected from `/playlistur.html` → `/playlistur/` to match the repo-based Pages URL structure

---

## 2026-06-05 — Medusa resize

### Changed
- `.hero-image` `max-width`: `600px` → `300px`
- Mobile breakpoint value: `340px` → `170px`

---

## ~2026-06-02 — NMS card consolidation

### Changed
- NMS card title restructured so "No Man's Sky" sits prominently above "Traveller's Codex"
- Card tag updated to "Fan Guide · Beacon & Voyagers Era"

---

## Earlier — Pre-changelog baseline

The hub existed prior to the entries above with the following established before this log began:

- Single-file `index.html` hub with Cormorant Garamond + Space Mono, `#0b0b0b` background, gold `#c9a84c` accents, cream `#e8e6dc` text
- Caravaggio Medusa hero image (`medusa.png`)
- Initial small-cards grid containing Office Tracker and OneSpan
- NMS Traveller's Codex project card
- Shared `nav.js` referenced by subtools as `../nav.js` with `onerror="void 0"` silent fail
- Cloudflare DNS/proxy in front of GitHub Pages on `gorgon.live`

I don't have a reliable record of the initial hub commit, so this is described as a baseline rather than dated.
