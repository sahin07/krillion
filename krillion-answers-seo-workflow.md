# Reference SEO workflow — minutecryptic.today/krillion-answers

Complete checklist of **every** structure/flow detail observed on the reference site.
Use this as the build bible for KrillionPro’s **new** answers page (not the existing anti-spoiler hubs).

Source audited: `https://minutecryptic.today/krillion-answers` (Dive #148 · Dec 10, 2026).

---

## Phase 0 — Product / URL system

- [x] **Evergreen today URL** that always shows current day  
  - **Ours:** `/krillion-answers-today` (keeps anti-spoiler hub at `/krillion-answers`)
  - Reference: `/krillion-answers` (canonical stays evergreen even when date changes in title)
- [x] **Dated day URLs** for archive SEO  
  - `/krillion-answers-today/YYYY-MM-DD`
  - `/krillion-answers-today/yesterday` alias
- [x] **Per-prompt child URLs** (one page per prompt per day)  
  - `/krillion-answers-today/YYYY-MM-DD-{slugified-prompt}`  
  - Example: `/krillion-answers-today/2026-12-10-name-a-fizzy-drink`
- [x] **Archive index URL**  
  - `/krillion-answers-today/archive`
- [ ] Related sibling hubs (internal link targets)  
  - Daily Hints page  
  - 100-pt Gems / One in a Krillion guide  
  - Unlimited  
  - Themed Packs  
  - Prompt Index  
  - Wiki  
  - Arcade modes (Unkrillion, Krillocity, Noillirk, Kabloom, Geography, Puffer Party)
- [ ] Daily content refresh pipeline (title date, dive #, answer counts, updated timestamp)

---

## Phase 1 — SEO head / metadata (exact pattern)

- [x] **Title tag** pattern:  
  `Krillion Answers Today (Month D, YYYY) – Dive #N | {site}`  
  → `lib/krillion-answers-seo/seo.ts`
- [x] **Meta description** packs: 100-pt picks + spoiler-free hints + prompt count + total answers + tier count
- [x] **robots:** `index, follow`
- [x] **Canonical:** evergreen today URL (`/krillion-answers-today`)
- [x] **Open Graph**
  - `og:type` = `article`
  - `og:title` = dated answers title (no site suffix OK)
  - `og:description` = same as meta description
  - `og:url` = canonical today URL
  - [ ] `og:image` (large share image) — defer until asset exists
- [x] **Twitter**
  - `twitter:card` = `summary_large_image`
  - matching title + description
- [x] **JSON-LD graph (all five)** → `lib/krillion-answers-seo/jsonld.ts`
  - [x] `CollectionPage`
  - [x] `Article` (dated, about today’s dive)
  - [x] `BreadcrumbList`
  - [x] `ItemList` (prompts / answers structure)
  - [x] `FAQPage` (+ `faq.ts` dated copy)
- [x] Optional: `title changed` freshness signal via daily title updates (SERP behavior)

---

## Phase 2 — Global chrome / top navigation

- [x] Site logo → home (site `Header`)
- [x] Mobile hamburger / toggle menu (site `Header`)
- [x] Horizontal **Krillion product pills** → `AnswersProductNav`
  - [x] Answers Today (active on this page)
  - [x] Today’s Dive
  - [x] Daily Hints
  - [x] 100-pt Gems
  - [x] Unlimited
  - [x] Themed Packs
  - [x] Prompt Index
  - [x] Wiki
  - [x] Arcade & More dropdown (Geography, Puffer Party, Unkrillion, Noillirk, Games hub)
    - Krillocity / Kabloom deferred until those routes exist

---

## Phase 3 — Hero / above-the-fold

- [x] **H1:** `Krillion Answers Today` → `AnswersHero`
- [x] **Lead subtitle** with prompt count, accepted answers, date, rarity tiers
- [x] **Status card** Dive # + date + Updated … UTC
- [x] **Date rail pills** Today / Hints / Yesterday / prior / Archive
- [x] **Discover more** promo block (Daily Dive, Unlimited, anti-spoiler hub)
- [x] Live route: `/krillion-answers-today` (shell only — TOC/cheat sheet next)

---

## Phase 4 — Jump to prompts (TOC)

- [x] Section: “Jump to a prompt” / `id="prompt-navigation"` → `AnswersPromptJump`
- [x] Stat strip: answers indexed / One in a Krillion count
- [x] **7 jump links** with index, prompt text, accepted count
- [x] Anchor targets `#krillion-prompt-1` … `#krillion-prompt-7`

---

## Phase 5 — 100-Pt Cheat Sheet (`#best-picks`)

- [x] Collapsible / reveal control → `AnswersCheatSheet`
- [x] Intro line: one-click 100-pt + 85-pt backup picks for every prompt
- [x] Soft CTA to progressive hints
- [x] For **each of 7 prompts** in the sheet: index, title, accepted, note, 100-pt + Copy, 85-pt backup
- [x] Secondary CTA to Prompt 01 hints

---

## Phase 6 — Global answer search

- [x] Search box → `AnswersSearch`
- [x] Placeholder with total count
- [x] Filters visible answers by query (tier + points + jump)
- [x] Clear restores
- [x] Stat chips: indexed / gems / tiers

---

## Phase 7 — Per-prompt module (repeat × 7)

Each prompt is an `<article id="krillion-prompt-N">` with this exact stack:

### 7A — Prompt header
- [x] Label: `Prompt N of 7`
- [x] **H3** = full prompt text
- [x] Meta line: accepted · tiers · One in a Krillion
- [x] **Mark prompt as completed** toggle
- [ ] Mid-page **Discover more** ad widgets between prompts (later polish)

### 7B — Progressive hints (3 levels)
- [x] Accordion: `Spoiler-free hints (3 progressive clues)`
- [x] Hints 1–3 from day JSON

### 7C — Tier accordion (`<details>` per tier)
- [x] 100 / 85 / 60 / 30 / 10 tier panels with Show/Hide, Copy, load-more
- Note: sample JSON lists are smaller than reference’s ~20k Deep Cut dumps — structure matches; data scale later

### 7D — Prompt footer links
- [x] `Full prompt breakdown` → child URL
- [x] `Back to prompts ↑` → jump nav

---

## Phase 8 — Arcade / keep-playing band

- [x] `AnswersArcadeBand` — quick links + side rail (Krillocity/Kabloom deferred; swapped real routes)

---

## Phase 9 — “Play all 5 Krillion-style games free” (H2)

- [x] `AnswersGamesGrid` — Unlimited, Unkrillion, Geography, Noillirk, Puffer Party

---

## Phase 10 — Scoring education (H2)

- [x] `AnswersScoringTable` — full 6-tier points + meaning

---

## Phase 11 — Reset countdown (H2)

- [x] H2: `Next Krillion update in` → `AnswersCountdown`
- [x] Live countdown units: Hours · Minutes · Seconds
- [x] Tied to daily reset (UTC)

---

## Phase 12 — Dive statistics table (H2)

- [x] H2: `Every prompt & rarity breakdown in Dive #N` → `AnswersDiveStats`
- [x] Intro + table columns (# / prompt / accepted / gems / common trap)
- [x] Prompt titles link to modules + child breakdown URLs

---

## Phase 13 — FAQ (H2 + FAQPage schema)

- [x] H2: `Krillion answers FAQ` → `AnswersFaq` (+ JSON-LD already in page head)
- [x] Dated accordion FAQs from `faq.ts`
- [x] Post-FAQ CTA link list

---

## Phase 14 — “More daily puzzle help” / network mesh (H2)

- [x] H2: `More daily puzzle help` → `AnswersPuzzleMesh`
- [x] Internal KrillionPro mesh cards (not off-site farm clones)

---

## Phase 15 — Footer link architecture

- [x] Reuse site `Footer` (full columns already). Custom reference footer deferred.

---

## Phase 16 — Per-prompt child page template

For each `/krillion-answers-today/YYYY-MM-DD-{prompt-slug}`:

- [x] Title / H1 / lead / dive badge / hints + tiers → `AnswersPromptChildView`
- [x] Sibling prompt links + back to full dive
- [x] Scoring + countdown + arcade reused

---

## Phase 17 — Dated day page template

- [x] `/krillion-answers-today/YYYY-MM-DD` + `/yesterday` via `[segment]`
- [x] Same hub layout as today (`AnswersDayView`)

---

## Phase 18 — Archive index

- [x] `/krillion-answers-today/archive` → `AnswersArchiveView`
- [x] Sample Dive #147 (Dec 9) added so yesterday/archive aren’t empty
- [x] Sitemap entries for today / archive / yesterday / days / prompts

---

## Phase 19 — UX micro-interactions (don’t skip)

- [ ] Reveal / Hide for 100-pt cheat sheet
- [ ] Show / Hide per tier `<details>`
- [ ] Copy-to-clipboard on 100-pt (and cheat-sheet) answers
- [ ] Load 250 more / Show more pagination on large tiers
- [ ] Mark prompt completed (local state)
- [ ] Search filter across all answers
- [ ] Smooth jump links + “Back to prompts ↑”
- [ ] Active states on Today’s Dive / Today pills
- [ ] Ad slots between sections (reference has multiple; optional for us)

---

## Phase 20 — Content / data model behind the page

- [ ] Daily record: date, diveNumber, updatedAtUTC
- [ ] Prompts[]: id, index, text, slug, acceptedCount
- [ ] Per prompt tiers: plankton/schooler/rare/deepCut/oneInAKrillion (+ optional tooClever)
- [ ] Each answer: label, points, tier, optional note/blurb, optional aliases
- [ ] Progressive hints[3] per prompt
- [ ] Plankton trap examples for stats table
- [ ] 100-pt gem + 85-pt backup for cheat sheet
- [ ] Totals: answersIndexed, gemCount, tiersInPlay
- [ ] Ingestion/update workflow (however content is sourced) + publish stamp

---

## Phase 21 — Internal linking / sitemap / discoverability

- [ ] Sitemap entries for today + dated days + per-prompt URLs + archive
- [ ] Hub ↔ hints ↔ gems ↔ unlimited ↔ packs ↔ prompt index ↔ wiki
- [ ] From play pages, link into answers hub where appropriate
- [ ] Breadcrumb UI matching BreadcrumbList schema
- [ ] Keep today canonical stable; dated pages self-canonical

---

## Phase 22 — QA checklist (parity with reference)

- [ ] View-source: title/desc/canonical/OG/Twitter/JSON-LD all present
- [ ] All 7 prompt anchors work
- [ ] Cheat sheet reveal works + copy works
- [ ] Search finds a known answer and shows tier/points
- [ ] Tier load-more works on a large Deep Cut list
- [ ] Child prompt URL renders standalone and links back
- [ ] Yesterday / archive navigation works
- [ ] Countdown ticks
- [ ] FAQ expands + FAQ schema validates
- [ ] Mobile layout: pills, accordions, tables usable
- [ ] No broken internal links in footer mesh

---

## Build order (recommended execution sequence)

1. Data model + sample day JSON  
2. Evergreen today page shell (meta + hero + date rail + TOC)  
3. Cheat sheet + search  
4. Per-prompt modules (hints + tiers + pagination + copy)  
5. Scoring + countdown + stats table + FAQ  
6. Arcade / keep-playing + footer mesh  
7. Per-prompt child routes  
8. Dated day routes + yesterday + archive  
9. Sitemap / breadcrumbs / cross-links  
10. Daily refresh pipeline  

---

## Explicitly out of scope for *this* checklist

- Replacing existing `/krillion-answers` anti-spoiler hub (this is a **new** product page/system)
- Push/deploy steps
- Sports expansion days
