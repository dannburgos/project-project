# Toyota · Encuentra tu Toyota — board v5 (lienzo_5)

Branch: `feat/toyota-prototype-adjustments`
Source design: `.claude/knowledge/toyota/encuentra-tu-toyota-lienzo-5.html` (copied from the user's Downloads)
Domain: `src/domains/toyota-advisor` (existing, bounded: the advisory module of the Toyota case prototype)

## Decisions

- **Static board** (user, 2026-12-07): 17 frames at 1440 px, one below the other. No navigation between screens.
- **Images**: gray placeholders (`TaVisual`) labelled IMG 01–09 like the HTML, until PNGs exist.
- **Logic stays real**: ranking, ties, budget filter and reasons come from `toyota-score.util` / `toyota-recommendation.util`.
  Only per-frame editorial bits (radar sight label, extra remark) come from `messages.ts`.

## Screens (HTML → code)

| # | Frame | Component |
|---|-------|-----------|
| 01 | Home + module start | `ta-home-screen` (restyle: dark panel + resting radar, catalog grid) |
| 02 | Q1 · city | `ta-question-screen` use, answers `[city]` |
| 03 | Q1 · + family | `ta-question-screen` use, answers `[city, family, highway]` |
| 04 | Q2 · car | `ta-question-screen` car (chip rows) |
| 05 | Q3 · priorities | `ta-question-screen` priorities (slots + chips) |
| 06 | Q4 · budget | `ta-question-screen` budget (bands + ruler with pins) |
| 07 | Profile | `ta-profile-screen` (interpretation + rows, locked radar) |
| 08 | Profile · editing budget | `ta-profile-screen editingPartId="budget"` (delta box) |
| 09 | Searching | `ta-analysis-screen` (think list, dimmed column) |
| 10 | Result | `ta-result-screen` (locked radar featured, 2 alts, compare bar) |
| 11 | Near | `ta-near-screen` (ask table + trade cards) |
| 12 | Closest | `ta-closest-screen` (budget bar) |
| 13 | Detail | `ta-detail-screen` (hotspots, versions vs budget, specs, CTA band) |
| 14 | Compare | `ta-compare-screen` |
| 15 | Loading (skeleton) | new `ta-loading-screen` |
| 16 | No matches | new `ta-empty-screen` |
| 17 | Error | new `ta-error-screen` |

## New shared pieces

- `molecules/ta-radar.tsx` — modes `rest | scan | lock | off`, top labels, car frame with corners, optional sight (`mira`), delta box, bottom status.
- `toyota-radar.util.ts` — builds radar copy from answers: leader, count, followers, tie sentence, "now/still first", budget-out list.
- `molecules/ta-said.tsx` — "what you already answered" summary line.
- Option short labels (`shortLabel`) for the summary; `countsAs` copy per tag for the profile.

## Steps

1. Copy HTML into knowledge; sample answers → priorities `space, comfort`.
2. Radar util + `TaRadar` + CSS (`ta-radar.css`).
3. Question screens (options, chip rows, slots, budget ruler, rail of squares, said line).
4. Profile (+ editing), searching.
5. Result, near, closest, detail, compare restyle to the HTML.
6. Loading / empty / error screens.
7. Board: 17 frames, messages, remove dead components/CSS.
8. Verify in browser, `pnpm lint`, `pnpm exec tsc --noEmit`.
