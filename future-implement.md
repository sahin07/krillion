# Future implement — keyword track

Implementation backlog driven by Google keyword interest (rising + breakout).  
Work top-down by priority. Mark items `[x]` when shipped.

Source snapshot: Search interest + % change / Breakout (rising 1–50 + breakout 1–30 where available).  
Refresh: **2026-12-03** — related rising 1–10 + rising-breakout 1–10; only **new** query strings appended below (already-listed phrases are not duplicated).  
Prior refresh: **2026-11-19**.

---

## Priority legend

| Tier | Meaning |
|------|---------|
| P0 | Brand / core product — protect & expand existing pages |
| P1 | High-intent rising queries — SEO + UX this sprint cycle |
| P2 | Breakout game names — new modes / landing pages |
| P3 | Adjacent / discovery / typos / competitor names |
| SKIP | Likely unrelated or non-product (validate before build) |

---

## Competitor gap — top priorities (2026-11-26)

Source: competitor theme / SEO surface on `krillion.cc` (categories hub + related landings).  
Build **original** KrillionPro modes (curated banks + unique art) — do not copy their packs or copy.

### Hold for future implementation (2026-12-14)

User hold list — do **not** drop; ship when capacity allows (with other themed / brand packs).

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P3** | Other brand / theme extras | TBD | [ ] | Variants / nicknames / animal-adjacent spinoffs (lion/giraffe/etc. only with own banks) |

### Zebra Krillion shipped (2026-12-15)

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P1** | **Zebra Krillion** | `/zebra-krillion` | [x] | Playable + SEO + savanna bg; zebra-led pack with African wildlife support; 7×45s |
| **P2** | Daily Zebra Challenge | — | [ ] | Deferred — not in v1 |
| **P2** | Live submission-frequency rarity DB | — | [ ] | Deferred — curated pack only for now |
| **P3** | Species / stripe specials + sibling animal routes | — | [ ] | Deferred (`/lion-krillion` etc. only when each has its own bank) |

### Curryillion playable shipped (2026-12-15)

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P1** | **Curryillion** (playable upgrade) | `/curryillion` | [x] | Replaced soft spelling landing with playable + SEO + feast bg; Indian-led global curry pack; 7×45s |
| **P2** | Daily Curryillion | — | [ ] | Deferred — not in v1 |
| **P2** | Live submission-frequency rarity DB | — | [ ] | Deferred — curated pack only for now |
| **P3** | Mystery / spice / regional specials + sibling routes | — | [ ] | Deferred (`/indian-curry-krillion` etc. only when each has its own bank) |

### Starillion shipped (2026-12-14)

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P1** | **Starillion** | `/starillion-brawl-stars` | [x] | Playable + SEO + shots; reuses Brawl Stars pack; sibling of `/brawl-stars-krillion` |
| **P2** | Starillion daily leaderboard | — | [ ] | Deferred — not in v1 |
| **P2** | Live submission-frequency rarity DB | — | [ ] | Deferred — curated pack only for now |
| **P3** | Mystery-round / multiplayer extras | — | [ ] | Deferred beyond the 7 curated prompts |

### Mineillion playable shipped (2026-12-15)

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P1** | **Mineillion** (playable upgrade) | `/mineillion` | [x] | Replaced nickname GuideShell with playable + SEO + voxel bg; reuses Minecraft unlimited pack; 45s; sibling of `/minecraft-krillion-game` |
| **P2** | Mineillion daily leaderboard | — | [ ] | Deferred — not in v1 |
| **P2** | Live submission-frequency rarity DB | — | [ ] | Deferred — curated pack only for now |
| **P3** | Mystery-block / version / dimension specials | — | [ ] | Deferred beyond the 7 curated prompts |

### Frat Krillion shipped (2026-12-15)

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P1** | **Frat Krillion** | `/frat-krillion` | [x] | New campus-culture pack + playable + SEO + varsity bg; safe content (no hazing / unsafe drinking rewards) |
| **P2** | Frat daily leaderboard | — | [ ] | Deferred — not in v1 |
| **P2** | Live submission-frequency rarity DB | — | [ ] | Deferred — curated pack only for now |
| **P3** | Greek-letter grid UI / mystery rounds | — | [ ] | Deferred — typed answers only in v1 |

### Unkrillion Unlimited shipped (2026-12-15)

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P0** | **Unkrillion Unlimited** | `/unkrillion-unlimited` | [x] | Endless sibling of `/unkrillion`; ~20-prompt pool; Continue/End Run; localStorage personal best |
| **P1** | Mystery / Speed / Ultra Rare modes | — | [ ] | Deferred — Endless only in v1 |
| **P1** | Daily Unlimited Challenge | — | [ ] | Deferred |
| **P2** | Multiplayer leaderboard | — | [ ] | Deferred — personal best only |
| **P2** | Live submission-frequency rarity DB | — | [ ] | Deferred — curated tiers |

### American sports polish wave (2026-12-14)

User order: American sports first. Full SEO article + gameplay screenshots (prompt / reveal / miss / results).

| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P1** | **NBA Krillion** (article + shots) | `/nba-krillion` | [x] | Dedicated `NbaSeoArticle` + `nba-*.webp` shots |
| **P1** | **MLB Krillion** (article + shots) | `/mlb-krillion` | [x] | Dedicated article + `mlb-*.webp` shots (local; push if needed) |
| **P2** | NFL / Gridiron polish | `/nfl-krillion` · `/gridiron-krillion` | [ ] | Already have articles — verify shot coverage vs NBA bar |
| **P2** | Long Shot / Basketball polish | `/long-shot-krillion` · `/basketball-krillion` | [ ] | Same bar if thin |
| **P2** | UFC polish | `/ufc-krillion` | [ ] | Same bar if thin |

### Seasonal / Trends extras (2026-12-06)
| Priority | Item | Route | Status | Notes |
|---|---|---|---|---|
| **P0** | Opposite of Krillion SEO | `/opposite-of-krillion` | [x] | New URL only — links to Reverse / Noillirk; no existing URL changes |
| **P0** | Christmas Krillion | `/christmas-krillion` | [x] | Playable 7×45s holiday bank + SEO + screenshots |
| **P1** | Baseball Krillion | `/baseball-krillion` | [x] | Playable 7×45s diamond bank + ballpark atmosphere + SEO |
| **P1** | Answers hub expand | `/guides/answers-today` + `/krillion-answers` | [x] | Hints only — no spoilers; richer FAQ / phrase coverage |
| **P1** | Unlimited free/endless SEO | `/unlimited-krillion` | [x] | Meta/OG/FAQ + free/endless/infinite phrase polish |
| **P2** | mineillion / pokekrillion / curryillion | `/mineillion` · `/pokekrillion` · `/curryillion` | [x] | Mineillion + Curryillion playable (2026-12-15); Pokekrillion still nickname → Pokémon |
| **P2** | Krillion variants hub | `/krillion-variants` | [x] | Guide: core + nicknames + themed packs (distinct from games-like) |

### Ship next (priority order)

| Pri | Item | Route(s) | Status | Notes |
|-----|------|----------|--------|-------|
| **P0** | **Geography Krillion** | `/geography-krillion` | [x] | Live: places rare-answer; alias `/krillion-geography` deferred |
| **P0** | **Countries Krillion** | `/countries-krillion` | [x] | Live: countries-only; shares Geography chrome |
| **P0** | **Categories hub** | `/krillion-categories` | [x] | Live: theme pack index; `/games` kept as flat directory |
| **P1** | **Multiplayer landing + spike** | `/multiplayer` | [ ] | **Deferred** — skip for now; rooms / shared dive; product spec first |
| **P1** | **1v1 duel** | `/1v1` · `/krillion-1v1` | [ ] | **Deferred** with multiplayer |
| **P1** | **Space Krillion** | `/space-krillion` | [x] | Live: rockets / galaxies / probes; alias `/krillion-space` deferred |
| **P1** | **Movies Krillion** | `/movies-krillion` | [x] | Live: film rare-answer; aliases deferred |
| **P1** | **Food Krillion** | `/food-krillion` | [x] | Live: food & drink rare-answer; aliases deferred |
| **P1** | **History Krillion** | `/history-krillion` | [x] | Live: empires / battles / figures; aliases deferred |
| **P1** | **Music Krillion** | `/music-krillion` | [x] | Live: instruments / composers / genres; aliases deferred |
| **P2** | **Gridiron Krillion** | `/gridiron-krillion` | [x] | Live: American football rare-answer (original brand) |
| **P2** | **NFL Krillion** | `/nfl-krillion` | [x] | Live: NFL-facing page; shares Gridiron pack; no logos |
| **P2** | **Soccer Krillion** | `/soccer-krillion` | [x] | Live: soccer / football rare-answer; listed on Sports hub |
| **P2** | **Basketball pack broaden** | `/basketball-krillion` | [x] | Live: WNBA / college / international beyond NBA |
| **P2** | **Daily archive landing** | `/krillion-archive` | [x] | Live: daily dates + safe question catalog / detail pages (no spoilers) |
| **P2** | **How to play page** | `/how-to-play-krillion` | [x] | Live: dedicated how-to + HowTo JSON-LD |
| **P2** | **Is Krillion AI?** | `/is-krillion-ai` | [x] | Live: trust / FAQ landing |
| **P2** | **I am one in a krillion** | `/i-am-one-in-a-krillion` | [x] | Live: meme / brand story SEO |
| **P3** | Brand spellings | `/curryillion` `/footbillion` `/kegillion` | [x] | Curryillion now playable; Footbillion / Kegillion still soft landings → play CTAs |
| **P3** | Adjacent games | Clueffy / Stranded / Eraly / Hopdown / Anthropeum | [x] | Mentioned on `/games-like-krillion` only — not rebuilt |
| **P3** | Embed guide | `/embed-guide` | [ ] | Later; after multiplayer / traffic need |

### Already covered vs competitor (do not rebuild)

| Competitor topic | Our live route |
|------------------|----------------|
| Animals | `/krillion-animal` |
| Science | `/science-krillion` |
| Words & language | `/wordplay-krillion` |
| Medicine | `/medical-krillion` |
| Farflung / Wonderhop | `/farflung` · `/wonderhop` |
| Pokemon / Minecraft / NBA / Sports | live |
| One in a Krillion / Infinite-ish | `/one-in-a-krillion` · `/unlimited-krillion` |
| Answers / What is Krillion | `/guides/answers-today` · about / home FAQ |
| Great ape focus | `/great-ape-krillion` |

### Recommended build sequence

1. Geography (+ Countries phase) → Categories hub update — **done**  
2. Space · Movies · Food · History · Music (theme sprint) — **done**  
3. Multiplayer landing + 1v1 spike — **deferred / skip for now**  
4. Gridiron + NFL + Soccer + Basketball — **done**
5. Archive · How to play · Is Krillion AI · I am one in a krillion — **done**
6. Adjacent games on `/games-like-krillion` — **done**
7. Brand spellings / embed only if Search Console justifies

---

## Track A — Rising searches (brand & modes)

### A1 — Queries 1–10

| # | Query | Interest | Change | Tier | Status | Planned work |
|---|-------|----------|--------|------|--------|--------------|
| 1 | `krillion game` | south | −20% | P0 | [x] | Homepage + `/games` title/H1/meta reinforce “Krillion game”; internal links |
| 2 | `krillion games` | north | +20% | P0 | [x] | `/games` hub (packs + modes); schema `ItemList`; nav label “Krillion Games” |
| 3 | `one in a krillion` | north | +30% | P0 | [x] | Live: `/one-in-a-krillion` dedicated landing + home/FAQ copy |
| 4 | `a krillion game` | north | +40% | P1 | [x] | Meta variants + FAQ “What is a Krillion game?”; soft match copy on home |
| 5 | `wordle` | north | +10% | P3 | [x] | Mentioned on `/games-like-krillion` word-guessing card; avoid trademark abuse in titles |
| 6 | `one in a krillion game` | north | +30% | P1 | [x] | Live: `/one-in-a-krillion` title/desc/FAQ exact-match |
| 7 | `unlimited krillion` | north | +20% | P0 | [x] | Live: `/unlimited-krillion` — keep SEO + related-games links |
| 8 | `krillion unlimited` | north | +20% | P0 | [x] | Alias: redirect deferred; phrase in Unlimited meta/keywords + hub copy |
| 9 | `games like krillion` | north | +30% | P1 | [x] | New page `/games-like-krillion` — similar games + our modes CTA |
| 10 | `the krillion` | north | +10% | P1 | [x] | Brand FAQ / about copy; optional `/the-krillion` → home |

### A2 — Queries 11–20

| # | Query | Interest | Change | Tier | Status | Planned work |
|---|-------|----------|--------|------|--------|--------------|
| 11 | `daily krillion` | south | −3% | P0 | [x] | Strengthen daily CTA copy (“Daily Krillion”); `/daily-challenge` meta |
| 12 | `krillion pokemon` | north | +60% | P1 | [x] | Live: `/pokemon-krillion` (fan-made disclaimer) |
| 13 | `pokemon krillion` | north | +40% | P1 | [x] | Same page; dual title/H2 + FAQ coverage |
| 14 | `noillirk` | north | +500% | P1 | [x] | Live: `/noillirk` + `/reverse-krillion` — common answers win |
| 15 | `krillion unlimited game` | north | +4% | P0 | [x] | Unlimited page title/desc include “Krillion unlimited game” |
| 16 | `the krillion game` | south | −10% | P0 | [x] | Home/about exact phrase; redirect `/the-krillion-game` → `/` |
| 17 | `daily games` | south | −20% | P3 | [ ] | Soft discovery copy on daily page (“daily games like Krillion”); avoid thin doorway pages |
| 18 | `krillion multiplayer` | north | +30% | P2 | [ ] | Product: async/shared dive or rooms; landing `/multiplayer` (spec first) |
| 19 | `long shot` | Breakout | P2 | [x] | Live: `/long-shot-krillion` |
| 20 | `poople` | north | +2% | P3 | [ ] | Competitor/adjacent; optional mention on `/games-like-krillion` only |

### A3 — Queries 31–50

| # | Query | Interest | Change | Tier | Status | Planned work |
|---|-------|----------|--------|------|--------|--------------|
| 31 | `krillion too clever` | north | +250% | P1 | [x] | Live: `/guides/too-clever` scoring tips + FAQ |
| 32 | `krillon game` | north | +30% | P1 | [x] | Typo redirects: `/krillon`, `/krillon-game` → home |
| 33 | `globle` | south | −40% | P3 | [ ] | Adjacent geography daily; list on `/games-like-krillion` only |
| 34 | `farflung` | Breakout | P2 | [x] | Live: `/farflung` cosmic rare-answer exploration |
| 35 | `worldle` | south | −30% | P3 | [ ] | Adjacent; discovery page mention (with Wordle/Globle) |
| 36 | `krillion 1v1` | north | +60% | P2 | [ ] | Multiplayer duel mode; `/1v1` under multiplayer spike |
| 37 | `cosmillion` | Breakout | P2 | [x] | Live: `/cosmillion` Classic Moonshot |
| 38 | `krillion type games` | north | +180% | P1 | [x] | Covered via `/games-like-krillion` type cards + `/games` hub |
| 39 | `wonderhop` | Breakout | P2 | [x] | Live: `/wonderhop` Magical Rarity Challenge |
| 40 | `puffer party krillion` | Breakout | P2 | [x] | Live: `/puffer-party-krillion` Don’t Fall party mode |
| 41 | `size it up` | south | −50% | P3 | [ ] | Adjacent sizing game; discovery mention or SKIP |
| 42 | `puffer party` | Breakout | P2 | [x] | Covered by `/puffer-party-krillion` |
| 43 | `sports krillion` | south | −10% | P1 | [x] | Live: `/sports-krillion` sports games listing hub |
| 44 | `plain` | Breakout | P3 | [x] | Live: `/plain-game` simple classic dive |
| 45 | `nba krillion` | north | +140% | P1 | [x] | Live: `/nba-krillion` (same pack, NBA naming) |
| 46 | `infinite krillion` | south | −20% | P0 | [x] | Alias redirect deferred; phrase in Unlimited meta (“Infinite Krillion practice”) |
| 47 | `plain game` | Breakout | P2 | [x] | Live: `/plain-game` |
| 48 | `krillion answers today` | north | +50% | P1 | [x] | Live: `/guides/answers-today` hints only — no spoilers |
| 49 | `1 in a krillion` | south | −3% | P0 | [x] | Live: `/1-in-a-krillion` → `/one-in-a-krillion`; copy + FAQ |
| 50 | `worlde` | south | −10% | P3 | [ ] | Typo of Wordle/Worldle — discovery page only |

### A4 — New from 2026-11-19 rising 1–10 (not already listed)

| # | Query | Interest | Change | Tier | Status | Planned work |
|---|-------|----------|--------|------|--------|--------------|
| A4.1 | `what is krillion` | north | +10% | P0 | [x] | Live: `/what-is-a-krillion` long explainer + home/About FAQ (reworded) |
| A4.2 | `krillion io` | south | −80% | SKIP | [x] | Competitor domain — do not mention or target; ignore |
| A4.3 | `connections` | north | +60% | P3 | [ ] | NYT Connections–adjacent; optional `/games-like-krillion` mention only (no trademark in title) |

> Already covered in A1–A3 (skipped): `krillion game`, `the krillion`, `unlimited krillion`, `krillion unlimited`, `wordle`, `one in a krillion`, `krillion games`.

### A5 — New from 2026-12-03 Trends (related + rising)

**Related top 10 — coverage**

| # | Query | Change | Tier | Status | Notes |
|---|-------|--------|------|--------|-------|
| 1 | `krillion game` | +4% | P0 | [x] | Home + `/games` |
| 2 | `krillion unlimited` | +6% | P0 | [x] | `/unlimited-krillion` (+ `/unlimited` redirect) |
| 3 | `unlimited krillion` | −2% | P0 | [x] | Same Unlimited page |
| 4 | `the krillion` | +4% | P1 | [x] | About / home brand copy; optional `/the-krillion` redirect still deferred |
| 5 | `one in krillion` | +10% | P0 | [x] | Soft phrase on `/one-in-a-krillion` + `/i-am-one-in-a-krillion` (missing “a”) |
| 6 | `wordle` | +8% | P3 | [x] | `/games-like-krillion` only — no TM in title |
| 7 | `one in a krillion` | −1% | P0 | [x] | `/one-in-a-krillion` + `/i-am-one-in-a-krillion` |
| 8 | `krillion games` | −1% | P0 | [x] | `/games` hub |
| 9 | `what is krillion` | +10% | P0 | [x] | `/what-is-a-krillion` |
| 10 | `krillion io` | −1% | SKIP | [x] | Competitor — ignore |

**Rising breakouts — new product/SEO candidates**

| # | Query | Change | Tier | Status | Planned work |
|---|-------|--------|------|--------|--------------|
| R1 | `zorro` / `zorro meaning` / `vend` | Breakout | SKIP | [x] | Likely unrelated viral noise — do not build unless Search Console shows Krillion intent |
| R2 | `doomscrolling krillion` | +4,600% | P1 | [x] | Live: `/doomscrolling-krillion` full playable + rich SEO (7×45s internet culture) |
| R3 | `doom scroll krillion` / `doomscroll krillion game` | +4k% / +2.9k% | P1 | [x] | Covered on doomscroll page meta/FAQ |
| R4 | `doomscrillion` | +700% | P1 | [x] | FAQ + keywords on `/doomscrolling-krillion` |
| R5 | `unkrillion` | +4,450% | P1 | [x] | Live: `/unkrillion` full playable unusual-answer challenge (7×45s) + rich SEO |
| R6 | `ocean quahog` | +2,950% | P2 | [x] | Live: `/ocean-quahog` full rich SEO ocean-culture guide; no spoilers |
| R7 | `brawl stars krillion` | +600% | P2 | [x] | Live: `/brawl-stars-krillion` full playable (7×45s) + fan-made Supercell disclaimer |

**Related 11–50 (2026-12-03) — coverage + gaps**

| # | Query | Change | Tier | Status | Notes |
|---|-------|--------|------|--------|-------|
| 11–13 | `mineillion` / `mineillion krillion` / `minellion` | +550% / +500% | P1 | [x] | Rich `/mineillion` nickname explainer → Minecraft Krillion |
| 14–15 | `minecraft krillion` / `krillion minecraft` | +200% / +180% | P0 | [x] | `/minecraft-krillion-game` keywords already |
| 16 | `ufc krillion` | +180% | P2 | [x] | Live: `/ufc-krillion` full playable MMA rarity (7×45s) + fan-made disclaimer |
| 17 | `medrare` | +100% | P2 | [x] | Live: `/medrare` full rich SEO Medical×rare explainer → Medical Krillion play CTA |
| 18 | `cosmillion` | +80% | P0 | [x] | `/cosmillion` live |
| 19 | `jinxed` | +80% | SKIP/P3 | [ ] | Validate intent — likely unrelated or adjacent; games-like only if Krillion-tied |
| 20–21 | `poke krillion` / `minecraft krillion game` | +70% | P0 | [x]/[ ] | Minecraft covered; add `poke krillion` phrase on `/pokemon-krillion` |
| 22 / 24 | `sports krillion` / `krillion sports` | +50% | P0 | [x] | `/sports-krillion` |
| 23 | `krillion unlimited free` | +50% | P0 | [x] | Unlimited meta/FAQ: free / no account |
| 25 | `fortnite krillion` | +50% | P2 | [x] | Live: `/fortnite-krillion` full playable (7×45s) + rich SEO + Epic fan disclaimer |
| 26 | `hunger games krillion` | +50% | P2 | [x] | Live: `/hunger-games-krillion` full playable (7×45s) + rich SEO + franchise fan disclaimer |
| 27 | `explain the origin and meaning of the krillion phrase and meme` | +50% | P0 | [x] | Covered by `/what-is-a-krillion` + `/i-am-one-in-a-krillion` — reinforce H2 |
| 28 | `medical krillion` | +40% | P0 | [x] | `/medical-krillion` |
| 29 | `crowdict` | +40% | P3 | [ ] | Adjacent discovery on `/games-like-krillion` only |
| 30 / 37 | `reverse krillion` / `krillion backwards` | — / +20% | P0 | [x] | `/reverse-krillion` + `/noillirk` + SEO `/opposite-of-krillion` |
| 31 / 38 | `maptap` / `map tap` | +30% / +20% | P3 | [ ] | Adjacent map daily — games-like mention only |
| 32 | `curryillion` | +30% | P0 | [x] | `/curryillion` |
| 33–35 | `nba` / `nfl` / `basketball krillion` | +30–20% | P0 | [x] | Live sports pages |
| 36 | `game like krillin` | +20% | P1 | [x] | Soft copy + keywords on `/games-like-krillion` (“krillin”) |
| 39 | `krillion free` | +20% | P0 | [x] | Home / About / site meta free messaging tighten |
| 40 | `frat krillion` | +20% | SKIP/P3 | [ ] | Validate; niche meme — full rich page only if intent clear, else skip |
| 41 / 43 / 45 / 49 | `krillion questions/answers/today` / `one in a krillion answers today` | +20–10% | P0 | [x] | Expanded `/guides/answers-today` + new `/krillion-answers` hub (no spoilers) |
| 42 | `far flung` | +10% | P0 | [x] | `/farflung` — ensure “far flung” spacing in meta |
| 44 / 48 | `krillion but endless` / `krillion endless` | +10% | P0 | [x] | Unlimited meta/FAQ/article: endless / free / infinite phrases |
| 46 | `what is krillion` | +10% | P0 | [x] | `/what-is-a-krillion` |
| 47 | `keillion` | +10% | P1 | [x] | Permanent redirect `/keillion` → home |
| 50 | `kri` | +10% | SKIP | [x] | Too short / noisy — do not target |

### SEO page bar (2026-12-03 — no thin soft landings)

Every Trends-driven route is an **independent, full SEO-friendly rich page**:

- Unique long-form copy (not a 2-paragraph funnel stub)
- Clear H1 matching the query intent + supporting H2s
- FAQ block + FAQ JSON-LD where questions exist
- Cross-links to related play/guides — related, not “this page is only a redirect”
- Canonical, meta title/description, sitemap entry, footer/guides wiring
- Playable pack/screenshots only when the brief is a real game mode; explainer pages still must be content-rich on their own

Do **not** ship thin “soft landing → play elsewhere” stubs for these Trends queries.

### Track A delivery order

1. **Aliases & redirects** — `krillion-unlimited`, `one-in-a-krillion`, `1-in-a-krillion`, `the-krillion`, `the-krillion-game`, `infinite-krillion`, typos `krillon` / `kirllion` / `keillion`
2. **Copy/SEO pass** — home, games hub, unlimited, daily (1–4, 6, 10–11, 15–16, 46, 49)
3. **Discovery page** — `/games-like-krillion` + **krillion type games** (9, 38) + Wordle/Worldle/Globle/poople/size-it-up (5, 17, 20, 33, 35, 41, 50)
4. **Help / anti-spoiler** — `krillion too clever` tips (31); `krillion answers today` hints-only (48)
5. **Theme packs** — Pokémon (12–13); Sports / NBA (43, 45)
6. **Reverse mode** — Noillirk / reverse Krillion (14 + breakout reverse cluster)
7. **Multiplayer / 1v1** — spec + MVP for 18 + 36
8. **Breakout modes** — Farflung, Cosmillion, Wonderhop, Puffer Party, Plain (34, 37, 39–40, 42, 44, 47)
9. **Measure** — Search Console impressions after each ship

---

## Track B — Breakout searches (new games / modes)

Treat as product + SEO opportunities. Group by **cluster** (one build covers many queries).

### B1 — Queries 1–10

| # | Query | Signal | Tier | Status | Planned work |
|---|-------|--------|------|--------|--------------|
| 1 | `long shot` | Breakout | P2 | [x] | Live: Long Shot Krillion `/long-shot-krillion` |
| 2 | `long shot game` | Breakout | P2 | [x] | Covered by `/long-shot-krillion` meta/title |
| 3 | `long shot game krillion` | Breakout | P2 | [x] | Hub + Sports listing cross-links |
| 4 | `long shot krillion game` | Breakout | P2 | [x] | Brand: Long Shot Krillion + keywords |
| 5 | `farflung` | Breakout | P2 | [x] | Live: `/farflung` cosmic rare-answer exploration |
| 6 | `cosmillion` | Breakout | P2 | [x] | Live: `/cosmillion` Classic Moonshot (bots) |
| 7 | `wonderhop` | Breakout | P2 | [ ] | Mode **Wonderhop**; `/wonderhop` |
| 8 | `puffer party krillion` | Breakout | P2 | [x] | Live: `/puffer-party-krillion` (KrillionPro Don’t Fall party) |
| 9 | `puffer party` | Breakout | P2 | [x] | Same page |
| 10 | `plain` | Breakout | P3 | [ ] | See `plain game` / `plane game` — validate intent |

### B2 — Queries 11–20

| # | Query | Signal | Tier | Status | Planned work |
|---|-------|--------|------|--------|--------------|
| 11 | `plain game` | Breakout | P2 | [x] | Live: `/plain-game` simple classic dive |
| 12 | `dartle` | Breakout | P3 | [ ] | Adjacent daily game; list on `/games-like-krillion` or skip |
| 13 | `kirllion` | Breakout | P1 | [x] | Permanent redirect `/kirllion` → home |
| 14 | `moonshot` | Breakout | P2 | [x] | Covered by `/cosmillion` Moonshot mode (alias deferred) |
| 15 | `minecraft krillion game` | Breakout | P0 | [x] | Live: `/minecraft-krillion-game` — tighten title/meta to exact query |
| 16 | `plane game` | Breakout | P3 | [x] | `/plane-game` → `/plain-game` |
| 17 | `krillion backwards game` | Breakout | P1 | [x] | Covered by `/noillirk` + Reverse SEO FAQ |
| 18 | `opposite of krillion` | Breakout | P1 | [x] | `/opposite-of-krillion` + `/reverse-krillion` + FAQ |
| 19 | `farflung game` | Breakout | P2 | [x] | Covered by `/farflung` title/keywords |
| 20 | `stranger things characters` | Breakout | P2 | [x] | Live: `/stranger-things-krillion` Upside Down challenge (fan-made) |

### B3 — Queries 21–30

| # | Query | Signal | Tier | Status | Planned work |
|---|-------|--------|------|--------|--------------|
| 21 | `long shot hoops game` | Breakout | P2 | [x] | Covered: sports/hoops prompts + FAQ on `/long-shot-krillion` |
| 22 | `long shot hoops` | Breakout | P2 | [x] | Same as 21 |
| 23 | `krillion.io` | Breakout | SKIP | [x] | Competitor site — do not mention, link, or SEO-target |
| 24 | `keillion` | Breakout | P1 | [x] | Permanent redirect `/keillion` → home |
| 25 | `longshot game` | Breakout | P2 | [x] | Keyword on `/long-shot-krillion` (redirect deferred in dev) |
| 26 | `eraly` | Breakout | P3 | [ ] | Validate intent; likely unrelated / typo — SKIP until GSC confirms |
| 27 | `perceptle` | Breakout | P3 | [ ] | Adjacent game; `/games-like-krillion` only |
| 28 | `reverse krillion` | Breakout | P1 | [x] | Live: `/reverse-krillion` |
| 29 | `spotle` | Breakout | P3 | [ ] | Adjacent; discovery page mention only |
| 30 | `great ape species` | Breakout | P2 | [x] | Live: `/great-ape-krillion` (apes only — not the general animal pack) |

### B4 — New from 2026-11-19 rising-breakout 1–10 (not already listed)

| # | Query | Signal | Tier | Status | Planned work |
|---|-------|--------|------|--------|--------------|
| B4.1 | `krillion noillirk` | Breakout | P1 | [x] | Live: `/noillirk` + `/reverse-krillion` — add phrase to Reverse meta/FAQ |
| B4.2 | `krillion answers` | Breakout | P1 | [x] | Covered by `/guides/answers-today` (hints only) — broaden keywords beyond “today” |
| B4.3 | `krillion sports` | Breakout | P1 | [x] | Live: `/sports-krillion` — dual phrasing with `sports krillion` in hub meta |
| B4.4 | `krillion puffer party` | Breakout | P2 | [x] | Live: `/puffer-party-krillion` |
| B4.5 | `krillion opposite` | Breakout | P1 | [x] | Live SEO `/opposite-of-krillion` → Reverse / Noillirk |
| B4.6 | `opposite krillion` | Breakout | P1 | [x] | Same as B4.5 / `opposite of krillion` |

> Already covered in Track A / B1–B3 (skipped): `noillirk`, `sports krillion`, `puffer party krillion`, `puffer party`.

### Track B clusters → one ship each

| Cluster | Queries covered | Route(s) | Phase |
|---------|-----------------|----------|-------|
| **Long Shot** | breakout 1–4, 21–22, 25; rising 19 | `/long-shot-krillion` | B1 |
| **Puffer Party** | breakout 8–9; rising 40, 42; B4.4 | `/puffer-party-krillion` Don’t Fall party (own mode) | B2 |
| **Cosmillion / Moonshot** | breakout 6, 14; rising 37 | `/cosmillion` Classic Moonshot (bots); `/moonshot` alias deferred | B3 |
| **Farflung** | breakout 5, 19; rising 34 | `/farflung` | B4 |
| **Wonderhop** | breakout 7; rising 39; fantasy rare-answer; Common Discovery→WonderHop Legend | `/wonderhop` | B5 [x] |
| **Plain / Plane** | breakout 10–11, 16; rising 44, 47 | `/plain-game` (+ plane alias) | B6 |
| **Reverse / Noillirk** | rising 14; breakout 17–18, 28; B4.1/5/6 (`krillion noillirk`, opposite variants) | `/reverse-krillion`, `/noillirk` | B7 (P1 — high +500%) |
| **Pokémon** | rising 12–13 | `/pokemon-krillion` | B8 |
| **Sports / NBA** | rising 43, 45; B4.3 `krillion sports` | `/sports-krillion` listing → `/nba-krillion` + more packs | B8b |
| **Stranger Things** | breakout 20 | `/stranger-things-krillion` | B9 |
| **Animal Krillion** | wildlife rare-answer; art: jungle safari splash; tagline “Think beyond the animal kingdom!”; scoring Common→Animal Legend (10/20/40/60/80/100) | `/krillion-animal` (outline also listed `/animal-krillion` — alias deferred) | B9b [x] |
| **Wordplay Krillion** | word / rhyme / language rare-answer; fantasy wonderland + glowing book; 7×45s; Common→Wordplay Legend | `/wordplay-krillion` | B9c [x] |
| **Science Krillion** | STEM rare-answer; futuristic lab; curated science banks; Common Discovery→Scientific Legend | `/science-krillion` | B9d [x] |
| **Medical Krillion** | medical / anatomy / clinical trivia rare-answer; curated banks; Common Knowledge→Medical Legend | `/medical-krillion` | B10 [x] |
| **Great Ape** | breakout 30; jungle waterfall; curated great-ape banks; Common→Ape Legend | `/great-ape-krillion` | B10b [x] |
| **Too clever / answers** | rising 31, 48; B4.2 `krillion answers` | guides (no spoilers) | B0 |
| **Typos** | `kirllion`, `keillion`, `krillon` | redirects / soft suggest | B0 (cheap) |
| **Infinite → Unlimited** | rising 46 | `/infinite-krillion` → unlimited | B0 |
| **What is Krillion** | A4.1 | home / about / FAQ | B0 |
| **Connections (adjacent)** | A4.3 | `/games-like-krillion` mention only | P3 |
| **Minecraft** | breakout 15 | already live | done |
| **Krillion-type / discovery** | rising 9, 38 | `/games-like-krillion` | P1 |
| **Adjacent only** | dartle, poople, perceptle, spotle, eraly, globle, worldle, worlde, size it up | discovery / SKIP | — |
| **Multiplayer / 1v1** | rising 18, 36 | `/multiplayer`, `/1v1` | product spike (P1 — see Competitor gap) |
| **Geography Krillion** | competitor categories | `/geography-krillion` | **P0 [x]** |
| **Countries Krillion** | competitor categories | `/countries-krillion` | **P0 [x]** |
| **Space Krillion** | competitor theme packs | `/space-krillion` | **P1 [x]** |
| **Movies Krillion** | competitor theme packs | `/movies-krillion` | **P1 [x]** |
| **Food Krillion** | competitor theme packs | `/food-krillion` | **P1 [x]** |
| **History Krillion** | competitor theme packs | `/history-krillion` | **P1 [x]** |
| **Music Krillion** | competitor theme packs | `/music-krillion` | **P1 [x]** |
| **NFL / Soccer / Basketball+** | competitor sports packs | `/nfl-krillion`, `/soccer-krillion`, `/basketball-krillion` | P2 after NBA hub |
| **Categories hub** | competitor `/krillion-categories` | `/krillion-categories` | **P0 [x]** |
| **Archive / How to play / AI FAQ** | competitor SEO pages | `/krillion-archive`, `/how-to-play-krillion`, `/is-krillion-ai` | P2 |

Each new mode should reuse the dive chrome pattern:

- `GamePageIntro` (title, short desc, related games)
- Play viewport (depth/zone HUD, sound, music, pass/dive)
- Continuous music until user mutes
- SEO article + FAQ targeting the keyword cluster
- Fan-theme disclaimer where needed (Pokémon, Stranger Things, Minecraft)
- Entry in `RELATED_GAMES` + header/footer

---

## Track C — Shared infrastructure (supports A + B)

| Item | Status | Notes |
|------|--------|-------|
| Keyword → route map in CMS/config | [ ] | Single source for redirects + nav |
| Typo redirects (`kirllion`, `keillion`, `krillon`) | [x] | Permanent → home via `next.config.ts` |
| Related games includes new modes | [ ] | Update `lib/game-pages.ts` per ship |
| Sitemap + `robots` for new routes | [ ] | Every new landing |
| Canonical + redirects for aliases | [x] | Unlimited / the-krillion / longshot aliases in `next.config.ts` |
| Fan-content legal disclaimers | [ ] | Pokémon / ST / Minecraft / NBA templates |
| Anti-spoiler policy for “answers today” | [x] | `/guides/answers-today` — hints only, never answer lists |
| Search Console monitoring sheet | [ ] | Rising 1–50 + breakout 1–30 monthly |
| Multiplayer / 1v1 tech spike doc | [ ] | Rooms, duels, async scores |

---

## Already live (do not rebuild)

| Surface | Route | Keywords covered |
|---------|-------|------------------|
| Daily Dive | `/` · `/daily-challenge` | krillion game, daily krillion (partial) |
| One in a Krillion | `/one-in-a-krillion` · `/1-in-a-krillion` → | Playable 7×25s dive + rarity rank; keywords: one in a krillion game |
| Unlimited Krillion | `/unlimited-krillion` · `/unlimited` | unlimited krillion, krillion unlimited, infinite krillion (aliases pending) |
| Minecraft Krillion | `/minecraft-krillion-game` | `minecraft krillion game` |
| Games hub | `/games` | krillion games (partial) · `/game-packs` removed |

---

## Implementation checklist (use as sprint board)

### Sprint — cheap wins (typos, aliases, live SEO)

- [x] Redirect `/krillion-unlimited` → `/unlimited-krillion`
- [x] Redirect `/infinite-krillion` → `/unlimited-krillion`
- [x] Dedicated `/one-in-a-krillion` landing (not thin redirect) — brand + top-tier guide
- [x] Redirect `/1-in-a-krillion` → `/one-in-a-krillion`
- [x] Redirect `/the-krillion` → `/`
- [x] Redirect `/the-krillion-game` → `/`
- [x] Redirect `/longshot` / `/long-shot` → `/long-shot-krillion`
- [x] Soft redirects: `/kirllion`, `/keillion`, `/krillon`, `/krillon-game` → home
- [ ] Tighten Minecraft title/meta for `minecraft krillion game`
- [x] Unlimited copy for `krillion unlimited game` / `infinite krillion` / free / endless
- [ ] Daily copy for `daily krillion`
- [x] Do not mention competitor `krillion.io` / `krillion io` (SKIP)

### Sprint — rising brand SEO

- [x] Homepage / games hub copy for `krillion game`, `krillion games` (natural, not duplicated walls of text)
- [x] FAQ / About: `what is krillion` (A4.1) — once per surface, different wording
- [x] Unlimited meta + one sentence for `unlimited krillion` / `krillion unlimited`
- [x] Page `/games-like-krillion` targeting `games like krillion` + `krillion type games`
- [x] Mentions: Connections-style grouping (A4.3) + STRANDED / Hopdown / Clueffy / Eraly / Anthropeum on games-like
- [ ] Light “vs Wordle” FAQ (no trademark in title tag)
- [x] Guide: `krillion too clever` (+250%) — `/guides/too-clever`
- [x] `krillion answers today` / `krillion answers` — `/guides/answers-today` hints only (no spoiler dump)

### Sprint — Sports / NBA (+140%)

- [x] Listing hub `/sports-krillion` (sports games directory)
- [x] Playable `/nba-krillion` listed on the hub
- [x] Cover `sports krillion`, `nba krillion`, `krillion sports`

### Sprint — Reverse / Noillirk (+500%)

- [x] Design reverse rules (common answers win / altitude)
- [x] Routes `/reverse-krillion` + `/noillirk`
- [x] Cover: `noillirk`, `krillion noillirk`, `reverse krillion`, `krillion backwards game`, `opposite of krillion`, `krillion opposite`, `opposite krillion`

### Sprint — Long Shot cluster

- [x] Design Long Shot rules (rarer answers / 35s longer clock)
- [x] Validate `long shot hoops` intent (sports/hoops prompts + rare-answer mode)
- [x] Pack + judge data
- [x] Page `/long-shot-krillion` — **Long Shot Krillion** intro + viewport + SEO
- [x] Meta for long shot / long shot game / longshot / long shot krillion / hoops

### Sprint — theme packs

- [x] `/pokemon-krillion` (`krillion pokemon`, `pokemon krillion`)
- [x] `/stranger-things-krillion` Upside Down challenge (7×45s, rarity meter, fan-made)
- [x] `/krillion-animal` — Animal Krillion (wildlife rare-answer; jungle safari BG + wooden-sign HUD from splash art; 7 rounds)
- [x] `/wordplay-krillion` — Wordplay Krillion (fantasy wonderland BG; 7×45s; rhymes/synonyms/puzzles)
- [x] `/science-krillion` — Science Krillion (futuristic lab BG; 7×45s; curated STEM banks)
- [x] `/medical-krillion` — Medical Krillion (futuristic medical lab BG; 7×25s; curated clinical banks)
- [x] `/great-ape-krillion` — Great Ape Krillion (jungle waterfall BG; 7×45s; curated primate banks)
- [x] Remove `/game-packs` placeholder page (hub is `/games` only)

### Later breakout modes

- [x] `/puffer-party-krillion` Don’t Fall party mode (covers puffer party cluster)
- [x] `/cosmillion` Classic + Space Survival + Rare Answer Hunt (bots; real MP later; `/moonshot` alias deferred)
- [x] `/farflung` cosmic rare-answer exploration (7×45s, rarity meter)
- [x] `/wonderhop` — WonderHop (floating islands BG; 7×45s; curated fantasy banks)
- [x] `/plain-game` (+ `/plane-game` redirect)
- [ ] Multiplayer MVP for `krillion multiplayer` + `krillion 1v1`

### Sprint — competitor gap (TOP PRIORITY)

- [x] **P0** `/geography-krillion` — Geography Krillion (places / maps rare-answer; 7×45s; curated banks)
- [x] **P0** `/countries-krillion` — Countries-only (7×45s; shares Geography chrome)
- [x] **P0** Categories hub — `/krillion-categories` (theme index; `/games` remains flat hub)
- [x] **P1** `/space-krillion` — Space Krillion (7×45s; curated orbital banks)
- [x] **P1** `/movies-krillion` — Movies Krillion (7×45s; curated cinema banks)
- [x] **P1** `/food-krillion` — Food Krillion (7×45s; curated kitchen banks)
- [x] **P1** `/history-krillion` — History Krillion (7×45s; curated chronicle banks)
- [x] **P1** `/music-krillion` — Music Krillion (7×45s; curated conservatory banks)
- [ ] **P1** `/multiplayer` landing + rooms spike
- [ ] **P1** `/1v1` · `/krillion-1v1` duel
- [x] **P2** `/gridiron-krillion` — Gridiron Krillion (7×45s; American football rare-answer)
- [x] **P2** `/nfl-krillion` — NFL-facing page (shares Gridiron pack; fan-made disclaimer)
- [x] **P2** `/soccer-krillion` — Soccer Krillion (7×45s; curated pitch banks; Sports hub)
- [x] **P2** `/basketball-krillion` — Basketball Krillion (7×45s; WNBA / college / international)
- [x] **P2** `/krillion-archive` — Daily Dive dates + safe prompt catalog (`/q/[slug]`, no answer spoilers)
- [x] **P2** `/how-to-play-krillion` — how-to guide + HowTo/FAQ JSON-LD
- [x] **P2** `/is-krillion-ai` — trust FAQ (curated banks, not chatbot inventing answers)
- [x] **P2** `/i-am-one-in-a-krillion` — brand / meme SEO landing
- [x] **P3** Adjacent games mentioned on `/games-like-krillion` (STRANDED, Hopdown, Clueffy, Eraly, Anthropeum, Connections-style)
- [x] **P3** Brand spellings — `/curryillion` · `/footbillion` · `/kegillion`
- [ ] **P3** `/embed-guide` — later (traffic / multiplayer)
- [x] **P2** `/plain-game` — simple classic dive (7×30s); `/plane-game` → `/plain-game`

---

## Notes

- Prefer **one canonical URL** per mode; use redirects for keyword aliases and typos.
- Breakout names may be competitor or fan terms — validate intent in Search Console before heavy build.
- `plain` / `plane game` / `long shot hoops` / `eraly` need intent checks before full builds.
- Never ship full “answers today” lists — tips/hints only (query 48 + AdSense/integrity risk).
- Themed IPs (Pokémon, Stranger Things, NBA): fan-made disclaimers; no official affiliation claims.
- Keep AdSense / legal pages linked from every new game page footer.
- Music: loop game track until user mutes (same as Minecraft / Unlimited).

)
