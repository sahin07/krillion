/**
 * Enrich an existing Krillion Answers SEO day JSON with Gemini copy.
 *
 * Uses ONLY the prompts / gems / traps already in the file.
 * Does NOT invent new answers, points, or tiers.
 *
 * Usage:
 *   node scripts/enrich-answers-seo-day.mjs 2026-12-10
 *   node scripts/enrich-answers-seo-day.mjs 2026-12-10 --dry-run
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data', 'krillion-answers-seo');

const HINT_TITLES = [
  'Trap check & first letter',
  'Word & letter pattern',
  'Edge-letter nudge',
];

function loadEnvLocal() {
  const envPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

function extractJson(text) {
  const raw = String(text ?? '').trim();
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenced ? fenced[1].trim() : raw;
  return JSON.parse(body);
}

function buildPromptPayload(day) {
  return {
    date: day.date,
    diveNumber: day.diveNumber,
    totals: day.totals,
    prompts: day.prompts.map((p) => ({
      index: p.index,
      prompt: p.prompt,
      acceptedCount: p.acceptedCount,
      gem: p.gem,
      deepCutBackup: p.deepCutBackup ?? null,
      commonTrap: p.commonTrap ?? null,
      sampleDeepCuts: (p.tiers?.find((t) => t.tier === 'deep_cut')?.answers ?? [])
        .slice(0, 3)
        .map((a) => a.label),
      samplePlankton: (p.tiers?.find((t) => t.tier === 'plankton')?.answers ?? [])
        .slice(0, 3)
        .map((a) => a.label),
    })),
  };
}

function validateEnrichment(day, enrichment) {
  if (!enrichment || typeof enrichment !== 'object') {
    throw new Error('Enrichment payload is not an object');
  }
  if (!Array.isArray(enrichment.prompts) || enrichment.prompts.length !== day.prompts.length) {
    throw new Error(
      `Expected ${day.prompts.length} prompt enrichments, got ${enrichment.prompts?.length}`
    );
  }
  for (let i = 0; i < day.prompts.length; i++) {
    const src = day.prompts[i];
    const out = enrichment.prompts[i];
    if (Number(out.index) !== src.index) {
      throw new Error(`Prompt index mismatch at ${i}: expected ${src.index}, got ${out.index}`);
    }
    if (!Array.isArray(out.hints) || out.hints.length !== 3) {
      throw new Error(`Prompt ${src.index} must have exactly 3 hints`);
    }
    for (const hint of out.hints) {
      if (!hint?.title || !hint?.body) {
        throw new Error(`Prompt ${src.index} has an incomplete hint`);
      }
    }
  }
  if (!Array.isArray(enrichment.seoFaqs) || enrichment.seoFaqs.length < 5) {
    throw new Error('seoFaqs must be an array with at least 5 items');
  }
  for (const item of enrichment.seoFaqs) {
    if (!item?.question || !item?.answer) {
      throw new Error('Each seoFaq needs question + answer');
    }
  }
}

async function enrichDay(day, ai) {
  const payload = buildPromptPayload(day);
  const system = [
    'You enrich copy for KrillionPro’s Answers Today SEO pages.',
    'Hard rules:',
    '- Use ONLY the provided prompts, gems, traps, and sample labels.',
    '- Do NOT invent new accepted answers, point values, rarity tiers, or dive facts.',
    '- Do NOT mention other websites, scraping, or external answer dumps.',
    '- Progressive hints must stay spoiler-aware: nudge toward the gem without dumping the full answer in hint 1.',
    '- Hint 3 may be closer to the gem pattern but still prefer letter/edge cues over saying the full gem unless unavoidable.',
    '- Keep tone human, concise, and useful for solvers.',
    '- Return STRICT JSON only. No markdown.',
  ].join('\n');

  const user = `Enrich this day pack into JSON with this shape:
{
  "prompts": [
    {
      "index": 1,
      "hints": [
        { "title": "Trap check & first letter", "body": "..." },
        { "title": "Word & letter pattern", "body": "..." },
        { "title": "Edge-letter nudge", "body": "..." }
      ]
    }
  ],
  "seoFaqs": [
    { "question": "...", "answer": "..." }
  ]
}

Requirements:
- One enrichment object per prompt, same indexes, same order.
- Exactly 3 hints per prompt using those titles in that order.
- 6–8 seoFaqs dated to Dive #${day.diveNumber} / ${day.date}.
- Mention search, rarity tiers, and One in a Krillion where natural.
- Keep answers factual to the provided totals only.

DAY PACK:
${JSON.stringify(payload, null, 2)}`;

  const models = [
    process.env.GEMINI_MODEL,
    'gemini-3.5-flash-lite',
    'gemini-3.8-flash',
    'gemini-flash-latest',
  ].filter(Boolean);

  let response;
  let lastError;
  for (const model of [...new Set(models)]) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        console.log(`  model=${model} attempt=${attempt}`);
        response = await ai.models.generateContent({
          model,
          contents: `${system}\n\n${user}`,
          config: {
            responseMimeType: 'application/json',
            temperature: 0.4,
          },
        });
        lastError = null;
        break;
      } catch (err) {
        lastError = err;
        const msg = String(err?.message || err);
        const retryable = /503|UNAVAILABLE|high demand|try again/i.test(msg);
        if (!retryable || attempt === 3) break;
        await new Promise((r) => setTimeout(r, attempt * 2500));
      }
    }
    if (response) break;
  }
  if (!response) throw lastError || new Error('Gemini request failed');

  const enrichment = extractJson(response.text);
  validateEnrichment(day, enrichment);

  const next = structuredClone(day);
  for (let i = 0; i < next.prompts.length; i++) {
    const hints = enrichment.prompts[i].hints.map((h, hi) => ({
      title: HINT_TITLES[hi] || String(h.title).trim(),
      body: String(h.body).trim(),
    }));
    next.prompts[i].hints = hints;
  }
  next.seoFaqs = enrichment.seoFaqs.map((item) => ({
    question: String(item.question).trim(),
    answer: String(item.answer).trim(),
  }));
  return next;
}

async function main() {
  loadEnvLocal();

  const date = process.argv[2];
  const dryRun = process.argv.includes('--dry-run');
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.error('Usage: node scripts/enrich-answers-seo-day.mjs YYYY-MM-DD [--dry-run]');
    process.exit(1);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    console.error('Missing GEMINI_API_KEY in .env.local');
    process.exit(1);
  }

  const filePath = path.join(DATA_DIR, `${date}.json`);
  if (!fs.existsSync(filePath)) {
    console.error(`No day file: ${filePath}`);
    process.exit(1);
  }

  const day = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (!Array.isArray(day.prompts) || day.prompts.length === 0) {
    console.error('Day file has no prompts');
    process.exit(1);
  }

  console.log(`Enriching ${date} (Dive #${day.diveNumber}) with Gemini…`);
  const ai = new GoogleGenAI({ apiKey });
  const enriched = await enrichDay(day, ai);

  if (dryRun) {
    console.log(JSON.stringify({
      date: enriched.date,
      promptHints: enriched.prompts.map((p) => ({
        index: p.index,
        prompt: p.prompt,
        hints: p.hints,
      })),
      seoFaqs: enriched.seoFaqs,
    }, null, 2));
    console.log('Dry run only — file not written.');
    return;
  }

  fs.writeFileSync(filePath, `${JSON.stringify(enriched, null, 2)}\n`, 'utf8');
  console.log(`Updated ${path.relative(ROOT, filePath)}`);
  console.log(`- prompts: ${enriched.prompts.length}`);
  console.log(`- seoFaqs: ${enriched.seoFaqs.length}`);
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
