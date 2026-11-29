# Changelog — countbrackmoor.github.io (gorgon.live hub)

All notable changes to the gorgon.live landing page and shared assets (nav.js, hub `index.html`, hero image, hub README).
Dates are approximate — reflect the session in which the change was made, not necessarily deployment.

The format is loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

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
