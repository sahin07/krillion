/**
 * Fallback: generate a full Answers SEO day JSON with Gemini when you're busy.
 *
 * Marks the file with source: "gemini-fallback" so you can replace it later
 * with real Dive data. Includes hints + seoFaqs in one pass.
 *
 * Usage:
 *   node scripts/generate-answers-seo-day.mjs 2026-12-11
 *   node scripts/generate-answers-seo-day.mjs 2026-12-11 --force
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

const TIER_POINTS = {
  one_in_a_krillion: 100,
  deep_cut: 85,
  rare: 60,
  schooler: 30,
  too_clever: 15,
  plankton: 10,
};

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

function slugifyPrompt(prompt) {
  return String(prompt)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function listDates() {
  if (!fs.existsSync(DATA_DIR)) return [];
  return fs
    .readdirSync(DATA_DIR)
    .filter((name) => /^\d{4}-\d{2}-\d{2}\.json$/.test(name))
    .map((name) => name.replace(/\.json$/, ''))
    .sort((a, b) => b.localeCompare(a));
}

function loadDay(date) {
  const filePath = path.join(DATA_DIR, `${date}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function recentPromptTexts(limit = 21) {
  const out = [];
  for (const date of listDates().slice(0, 5)) {
    const day = loadDay(date);
    if (!day?.prompts) continue;
    for (const p of day.prompts) out.push(p.prompt);
  }
  return out.slice(0, limit);
}

function normalizeDay(raw, date, diveNumber) {
  if (!Array.isArray(raw.prompts) || raw.prompts.length !== 7) {
    throw new Error('Generated day must include exactly 7 prompts');
  }

  const prompts = raw.prompts.map((p, i) => {
    const index = i + 1;
    const promptText = String(p.prompt || '').trim();
    if (!promptText) throw new Error(`Prompt ${index} missing text`);

    const gemLabel = String(p.gem?.label || '').trim();
    if (!gemLabel) throw new Error(`Prompt ${index} missing gem`);

    const tiersIn = Array.isArray(p.tiers) ? p.tiers : [];
    const byTier = new Map(tiersIn.map((t) => [t.tier, t]));

    const ensureTier = ['one_in_a_krillion', 'deep_cut', 'rare', 'schooler', 'plankton'];
    const tiers = ensureTier.map((tier) => {
      const src = byTier.get(tier) || {};
      let answers = Array.isArray(src.answers)
        ? src.answers
            .map((a) => ({
              label: String(a.label || a).trim(),
              ...(a.note ? { note: String(a.note).trim() } : {}),
            }))
            .filter((a) => a.label)
        : [];

      if (tier === 'one_in_a_krillion') {
        answers = [
          {
            label: gemLabel,
            ...(p.gem?.note ? { note: String(p.gem.note).trim() } : {}),
          },
        ];
      }
      if (answers.length === 0) {
        answers = [{ label: tier === 'plankton' ? 'Common pick' : `${tier} pick` }];
      }

      return {
        tier,
        points: TIER_POINTS[tier],
        count: answers.length,
        answers,
      };
    });

    const acceptedCount = tiers.reduce((sum, t) => sum + t.count, 0);
    const trapLabel = String(p.commonTrap?.label || tiers.at(-1)?.answers?.[0]?.label || 'Common pick').trim();
    const deepCutBackupLabel = String(
      p.deepCutBackup?.label || tiers.find((t) => t.tier === 'deep_cut')?.answers?.[0]?.label || ''
    ).trim();

    const hintsRaw = Array.isArray(p.hints) ? p.hints : [];
    const hints = HINT_TITLES.map((title, hi) => ({
      title,
      body: String(hintsRaw[hi]?.body || hintsRaw[hi] || `Hint ${hi + 1} for “${promptText}”.`).trim(),
    }));

    return {
      index,
      id: `d${diveNumber}-p${index}`,
      prompt: promptText,
      slug: slugifyPrompt(promptText),
      acceptedCount,
      gemCount: 1,
      commonTrap: {
        label: trapLabel,
        points: Number(p.commonTrap?.points) || 10,
        tier: p.commonTrap?.tier || 'plankton',
      },
      gem: {
        label: gemLabel,
        ...(p.gem?.note ? { note: String(p.gem.note).trim() } : {}),
      },
      ...(deepCutBackupLabel ? { deepCutBackup: { label: deepCutBackupLabel } } : {}),
      hints,
      tiers,
    };
  });

  const answersIndexed = prompts.reduce((sum, p) => sum + p.acceptedCount, 0);
  const seoFaqs = Array.isArray(raw.seoFaqs)
    ? raw.seoFaqs
        .filter((f) => f?.question && f?.answer)
        .map((f) => ({
          question: String(f.question).trim(),
          answer: String(f.answer).trim(),
        }))
    : [];

  return {
    date,
    diveNumber,
    updatedAt: new Date().toISOString(),
    source: 'gemini-fallback',
    totals: {
      answersIndexed,
      gems: 7,
      tiersInPlay: 5,
      promptCount: 7,
    },
    prompts,
    ...(seoFaqs.length ? { seoFaqs } : {}),
  };
}

async function generateWithGemini(ai, date, diveNumber, avoidPrompts) {
  const system = [
    'You create a fallback daily Krillion Answers SEO day pack for KrillionPro.',
    'This is a temporary ranking-maintenance pack the owner may replace later with real Dive data.',
    'Return STRICT JSON only.',
    'Create exactly 7 original “Name a …” style prompts.',
    'Do not reuse avoided prompts.',
    'Each prompt needs: gem (100-pt obscure pick + short note), deepCutBackup, commonTrap, 3 progressive hints, and tiered answers.',
    'Tiers required: one_in_a_krillion (1), deep_cut (3-5), rare (2-4), schooler (2-3), plankton (2-3).',
    'Also include 6 seoFaqs dated to this dive/day.',
    'Keep labels family-friendly and plausible trivia answers.',
  ].join('\n');

  const user = `Create the day pack for date=${date}, diveNumber=${diveNumber}.

Avoid these recent prompts:
${avoidPrompts.map((p) => `- ${p}`).join('\n') || '- (none)'}

JSON shape:
{
  "prompts": [
    {
      "prompt": "Name a ...",
      "gem": { "label": "...", "note": "..." },
      "deepCutBackup": { "label": "..." },
      "commonTrap": { "label": "...", "points": 10, "tier": "plankton" },
      "hints": [
        { "title": "Trap check & first letter", "body": "..." },
        { "title": "Word & letter pattern", "body": "..." },
        { "title": "Edge-letter nudge", "body": "..." }
      ],
      "tiers": [
        { "tier": "one_in_a_krillion", "answers": [{ "label": "...", "note": "..." }] },
        { "tier": "deep_cut", "answers": [{ "label": "..." }] },
        { "tier": "rare", "answers": [{ "label": "..." }] },
        { "tier": "schooler", "answers": [{ "label": "..." }] },
        { "tier": "plankton", "answers": [{ "label": "..." }] }
      ]
    }
  ],
  "seoFaqs": [{ "question": "...", "answer": "..." }]
}`;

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
            temperature: 0.7,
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
  if (!response) throw lastError || new Error('Gemini generate failed');
  return extractJson(response.text);
}

async function main() {
  loadEnvLocal();

  const date = process.argv[2];
  const force = process.argv.includes('--force');
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.error('Usage: node scripts/generate-answers-seo-day.mjs YYYY-MM-DD [--force]');
    process.exit(1);
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    console.error('Missing GEMINI_API_KEY in .env.local');
    process.exit(1);
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const outPath = path.join(DATA_DIR, `${date}.json`);
  if (fs.existsSync(outPath) && !force) {
    console.log(`Exists: ${outPath} (use --force to overwrite)`);
    process.exit(0);
  }

  const latest = listDates()[0] ? loadDay(listDates()[0]) : null;
  const diveNumber = latest?.diveNumber ? Number(latest.diveNumber) + 1 : 149;
  const avoid = recentPromptTexts();

  console.log(`Generating fallback day ${date} as Dive #${diveNumber}…`);
  const ai = new GoogleGenAI({ apiKey });
  const raw = await generateWithGemini(ai, date, diveNumber, avoid);
  const day = normalizeDay(raw, date, diveNumber);

  fs.writeFileSync(outPath, `${JSON.stringify(day, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, outPath)}`);
  console.log(`source=${day.source} prompts=${day.prompts.length} answers=${day.totals.answersIndexed}`);
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
