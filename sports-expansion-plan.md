# Sports & modes expansion plan

Day-by-day build order for KrillionPro. Implement **one day at a time**. Do not start the next day until the current day’s checklist is done (playable or facing page live, SEO article + FAQ, screenshots where required, sitemap / sports hub / games / footer / `llms.txt` / `lib/game-pages.ts` / `lib/category-packs.ts` wired).

**Rules**

- Prefer **new URLs only** — do not rename existing canons.
- League/tour pages that share a pack must say so in FAQ (NFL → Gridiron pattern) + strong fan-made trademark disclaimer.
- No thin stubs: unique long-form SEO even for facing pages.
- Screenshots: real gameplay shots (prompt / reveal / miss / results) for new playable packs; facing pages may reuse the shared pack’s shots with honest captions.
- Push/deploy only when asked.

**Already live — skip rebuild**

| Mode | Route |
|------|--------|
| NBA | `/nba-krillion` |
| Basketball | `/basketball-krillion` |
| Soccer | `/soccer-krillion` |
| Gridiron / NFL | `/gridiron-krillion` · `/nfl-krillion` |
| Baseball | `/baseball-krillion` |
| UFC | `/ufc-krillion` |
| Long Shot | `/long-shot-krillion` |
| Geography | `/geography-krillion` |
| Movies | `/movies-krillion` |
| Animal | `/krillion-animal` |
| Space | `/space-krillion` |
| Music | `/music-krillion` |
| Fortnite / Brawl Stars | themed (not a generic Esports hub) |

---

## Day 1 — Premier League Krillion (original pack)

| | |
|--|--|
| **Route** | `/premier-league-krillion` |
| **Type** | **Original** 7×45s PL-flavoured football rarity pack (not Soccer facing) |
| **Play** | Own pack + DiveGame + navy/lime atmosphere |
| **SEO** | Brief-aligned meta/H2/categories/tiers/ranks/FAQ + disclaimer |
| **Wire** | Sports hub card, sitemap, games, footer, related pills |

- [x] Own `premier-league-1` pack (clubs, stadiums, players, managers, rules, records, history)
- [x] PL tier + rank labels per brief
- [x] Page + SEO article + FAQ JSON-LD
- [x] Hub + sitemap + nav wiring
- [x] Fan-made disclaimer (no official logos)

---

## Day 2 — Champions League Krillion (original pack)

| | |
|--|--|
| **Route** | `/champions-league-krillion` |
| **Type** | **Original** 7×45s UCL / European Cup rarity pack (not Soccer facing) |
| **Play** | Own pack + DiveGame + navy/starball-gold atmosphere |
| **SEO** | Brief-aligned meta/H2/categories/tiers/ranks/FAQ + UEFA disclaimer |
| **Wire** | Sports hub card, sitemap, games, footer, related pills |

- [x] Own `champions-league-1` pack (winners, venues, legends, managers, formats, records, history)
- [x] UCL tier + rank labels
- [x] Page + SEO article + FAQ JSON-LD
- [x] Hub + sitemap + nav wiring
- [x] Fan-made disclaimer (no official logos)

---

## Day 3 — La Liga Krillion (facing → Soccer)

| | |
|--|--|
| **Route** | `/la-liga-krillion` |
| **Type** | Facing page — shared Soccer pack |
| **SEO** | Unique La Liga guide + league/club disclaimer |

- [x] Page + SEO + FAQ
- [x] Wire sports hub + sitemap + nav
- [x] Cross-link other football facings

---

## Day 4 — MLB Krillion (facing → Baseball)

| | |
|--|--|
| **Route** | `/mlb-krillion` |
| **Type** | Facing page — shared Baseball pack |
| **Play** | Reuse `BaseballDiveGame` + chrome |
| **SEO** | MLB-facing guide + “not affiliated with MLB” |

- [x] Page + SEO + FAQ
- [x] Wire sports hub + sitemap + nav
- [x] Cross-link `/baseball-krillion`

---

## Day 5 — Golf Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/golf-krillion` |
| **Type** | **New** 7×45s rare-answer pack |
| **Assets** | `data/dives/golf-1.json`, `lib/dive/golf.ts`, API route, DiveGame, atmosphere, SEO, **real** screenshots |
| **Topics** | Clubs/equipment, courses, majors, golfers, shot types, rules/terms, tours |

- [ ] Pack JSON + lib + judge/API wiring
- [ ] DiveGame + atmosphere + audio mute pattern
- [ ] SEO article + FAQ + gameplay screenshots (prompt/reveal/miss/results)
- [ ] Wire sports hub + categories + sitemap + nav

---

## Day 6 — PGA Krillion (facing → Golf)

| | |
|--|--|
| **Route** | `/pga-krillion` |
| **Type** | Facing page — shared Golf pack |
| **SEO** | PGA-facing guide; not affiliated with PGA of America / PGA Tour |

- [ ] Page + SEO + FAQ
- [ ] Wire sports hub + sitemap + nav
- [ ] Cross-link `/golf-krillion`

---

## Day 7 — F1 Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/f1-krillion` |
| **Type** | **New** 7×45s motorsport pack |
| **Topics** | Circuits, teams/constructors, drivers, race terms, flags/rules, eras |
| **Legal** | Fan-made — not affiliated with Formula 1 / FIA / teams |

- [ ] Pack + lib + API + DiveGame + atmosphere
- [ ] SEO + screenshots
- [ ] Wire hubs

---

## Day 8 — Boxing Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/boxing-krillion` |
| **Type** | **New** 7×45s pack (distinct from UFC) |
| **Topics** | Weight classes, punches/combos, legends, venues, rules, belts (generic) |
| **Legal** | Fan-made — no sanctioning-body logos as branding |

- [ ] Pack + playable UI + SEO + screenshots
- [ ] Wire sports hub; cross-link UFC as “MMA sibling”

---

## Day 9 — Badminton Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/badminton-krillion` |
| **Type** | **New** 7×45s pack |
| **Topics** | Shots, grips, scoring, equipment, tournaments, players, court terms |
| **Note** | Large international audience — keep copy global, not one-country only |

- [ ] Pack + playable UI + SEO + screenshots
- [ ] Wire hubs

---

## Day 10 — Volleyball Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/volleyball-krillion` |
| **Type** | **New** 7×45s pack |
| **Topics** | Positions, skills, rules, indoor vs beach, competitions, legends |

- [ ] Pack + playable UI + SEO + screenshots
- [ ] Wire hubs

---

## Day 11 — Cricket Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/cricket-krillion` |
| **Type** | **New** 7×45s pack |
| **Topics** | Formats, shot types, fielding positions, bowling, grounds, competitions |
| **Legal** | Not affiliated with ICC / boards |

- [ ] Pack + playable UI + SEO + screenshots
- [ ] Wire hubs

---

## Day 12 — Tennis Krillion (new playable pack)

| | |
|--|--|
| **Route** | `/tennis-krillion` |
| **Type** | **New** 7×45s pack |
| **Topics** | Surfaces, strokes, majors, scoring terms, legends, venues |

- [ ] Pack + playable UI + SEO + screenshots
- [ ] Wire hubs

---

## Day 13 — Hockey Krillion (+ optional NHL facing)

| | |
|--|--|
| **Route** | `/hockey-krillion` (required) · `/nhl-krillion` (optional same day or Day 13b) |
| **Type** | New pack; NHL = facing twin if desired |
| **Topics** | Positions, penalties, equipment, arenas, legends, leagues |

- [ ] Hockey pack + playable + SEO + screenshots
- [ ] Optional NHL facing + disclaimer
- [ ] Wire hubs

---

## Day 14 — Esports Krillion hub (directory only)

| | |
|--|--|
| **Route** | `/esports-krillion` |
| **Type** | Hub listing existing + future packs (not a new mechanic) |
| **Links** | Fortnite, Brawl Stars, and room for more |
| **Do not** | Rebuild Fortnite/Brawl; no thin “esports trivia” stub without a pack |

- [ ] Hub page + SEO explaining directory vs themed packs
- [ ] Wire games + sports-adjacent / categories as fits
- [ ] Cross-link live esports-themed modes

---

## Backlog (not scheduled)

- Olympics Krillion — seasonal only when Trends spike
- Cricket/Tennis league facings (IPL, Wimbledon, etc.) — only after base packs exist
- Generic “Sports Endless” twin of Unlimited — skip (cannibalizes Unlimited)

---

## Per-day definition of done

1. Route loads with Header / playable (or facing play) / SEO article / Footer  
2. FAQ JSON-LD when FAQs exist  
3. Fan disclaimer when trademarks are involved  
4. Sitemap + Sports hub (`SPORTS_GAMES`) + `lib/game-pages.ts` + categories if sports-kind  
5. Footer / `llms.txt` entry  
6. Mark the day `[x]` in this file when shipped  

---

## Progress log

| Day | Item | Status | Shipped |
|-----|------|--------|---------|
| 1 | Premier League (original pack) | [x] | Local — `/premier-league-krillion` |
| 2 | Champions League (original pack) | [x] | Local — `/champions-league-krillion` |
| 3 | La Liga | [x] | Local — `/la-liga-krillion` |
| 4 | MLB | [x] | Local — `/mlb-krillion` |
| 5 | Golf (pack) | [ ] | |
| 6 | PGA | [ ] | |
| 7 | F1 | [ ] | |
| 8 | Boxing | [ ] | |
| 9 | Badminton | [ ] | |
| 10 | Volleyball | [ ] | |
| 11 | Cricket | [ ] | |
| 12 | Tennis | [ ] | |
| 13 | Hockey (+ NHL?) | [ ] | |
| 14 | Esports hub | [ ] | |

When ready to build, say **“do Day N”** and implement only that day’s checklist.
