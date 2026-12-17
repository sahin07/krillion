import type { ArchiveCategoryId, ArchiveQuestion } from '@/lib/archive/catalog';

export type ArchiveGuideFaq = {
  question: string;
  answer: string;
};

export type ArchiveQuestionGuide = {
  /** One-line meta / lead description (unique per prompt). */
  metaDescription: string;
  approachHeading: string;
  approachParagraphs: string[];
  playbookHeading: string;
  playbookParagraphs: string[];
  rarityHeading: string;
  rarityParagraphs: string[];
  faqs: ArchiveGuideFaq[];
};

type PromptShape = {
  subject: string;
  startsWith?: string;
  endsWith?: string;
  contains?: string;
  isNameA: boolean;
  isListConstraint: boolean;
  foodCue: boolean;
  placeCue: boolean;
  animalCue: boolean;
  sportCue: boolean;
  scienceCue: boolean;
  mediaCue: boolean;
};

const CATEGORY_PLAYBOOK: Record<
  ArchiveCategoryId,
  { heading: string; paragraphs: string[] }
> = {
  animals: {
    heading: 'Animals playbook',
    paragraphs: [
      'Think past mascot animals and zoo favorites. Taxonomy branches, habitats, and less-photographed species usually sit deeper than the first mammal everyone types.',
      'Scientific names, regional subspecies, and extinct-but-accepted creatures can land when the bank includes them — common pets and farm animals are the shallow band.',
    ],
  },
  sports: {
    heading: 'Sports playbook',
    paragraphs: [
      'First-reflex league winners, superstar names, and household trophies tend to score shallow. Niche competitions, shorter-lived clubs, and stats that only diehards track dig deeper.',
      'Mind the sport’s vocabulary: some prompts want a team, some a tournament format, some a player statistic — matching the exact noun beats a flashy near-miss.',
    ],
  },
  science: {
    heading: 'Science playbook',
    paragraphs: [
      'Textbook chapter titles and brand-name elements are the easy hits. Obscure elements, lab techniques, medical eponyms, and field-specific jargon are where depth lives.',
      'If the prompt allows synonyms or alternate nomenclature, prefer the precise accepted label over a casual everyday phrase.',
    ],
  },
  geography: {
    heading: 'Geography playbook',
    paragraphs: [
      'Capitals and tourist cities fill the plankton band. Border towns, overseas territories, microstates, and place names with unusual spelling rules dig further.',
      'Read constraints carefully — coastlines, letter rules, and “starts with” filters eliminate most of the map people name first.',
    ],
  },
  entertainment: {
    heading: 'Entertainment playbook',
    paragraphs: [
      'Blockbuster titles and chart-topping artists are the safe shallow picks. Side characters, short-lived shows, indie games, and deep-cut album tracks usually score rarer.',
      'Match the medium the prompt asks for (film vs series vs song vs game) — a clever crossover still misses if the bank is scoped to one format.',
    ],
  },
  general: {
    heading: 'General-knowledge playbook',
    paragraphs: [
      'Open-ended “name a…” prompts reward leaving the first three ideas behind. Everyday objects and household brands sit shallow; specialized tools, regional dishes, and obscure categories go deeper.',
      'When the prompt stacks constraints (letter endings, one word, no food, etc.), use those filters as your brainstorming grid instead of freestyle guessing.',
    ],
  },
};

function stripPromptPrefix(prompt: string): string {
  return prompt
    .replace(/^name\s+(an?|the|some|one)\s+/i, '')
    .replace(/^name\s+/i, '')
    .replace(/\?+$/, '')
    .trim();
}

function parsePromptShape(prompt: string): PromptShape {
  const lower = prompt.toLowerCase();
  const subject = stripPromptPrefix(prompt);

  const startsMatch = lower.match(/starts?\s+with\s+["']?([a-z0-9])/i);
  const endsMatch = lower.match(/ends?\s+(?:with|in)\s+["']?([a-z0-9]+)/i);
  const containsMatch = lower.match(/contain(?:s|ing)?\s+["']?([a-z0-9]+)/i);

  return {
    subject: subject || prompt,
    startsWith: startsMatch?.[1]?.toUpperCase(),
    endsWith: endsMatch?.[1]?.toLowerCase(),
    contains: containsMatch?.[1]?.toLowerCase(),
    isNameA: /^name\s+/i.test(prompt),
    isListConstraint:
      /starts?\s+with|ends?\s+(?:with|in)|one-?word|no food|excluding|except/i.test(
        lower
      ),
    foodCue: /food|drink|dish|cuisine|meal|fruit|vegetable|spice/i.test(lower),
    placeCue:
      /city|town|country|countries|capital|island|river|mountain|place|landmark/i.test(
        lower
      ),
    animalCue: /animal|bird|fish|mammal|insect|species|creature|ape|whale/i.test(
      lower
    ),
    sportCue:
      /sport|team|player|league|tournament|soccer|basketball|football|cricket|rugby|baseball/i.test(
        lower
      ),
    scienceCue:
      /element|chemical|science|planet|star|medical|disease|organ|molecule|field of/i.test(
        lower
      ),
    mediaCue:
      /movie|film|tv|show|song|album|game|video game|book|character|band/i.test(
        lower
      ),
  };
}

function buildApproach(q: ArchiveQuestion, shape: PromptShape): string[] {
  const paras: string[] = [];

  if (shape.isNameA) {
    paras.push(
      `“${q.prompt}” is an open-ended name-a prompt inside ${q.packTitle}. Your job is not to find the “correct” answer — many labels can land — but to skip the first reflex and hunt something the bank treats as rarer.`
    );
  } else {
    paras.push(
      `This archive entry covers “${q.prompt}” from ${q.packTitle}. Read the wording literally: every constraint in the sentence is part of what the answer bank accepts.`
    );
  }

  const constraintBits: string[] = [];
  if (shape.startsWith) {
    constraintBits.push(`starts with “${shape.startsWith}”`);
  }
  if (shape.endsWith) {
    constraintBits.push(`ends with “${shape.endsWith}”`);
  }
  if (shape.contains) {
    constraintBits.push(`contains “${shape.contains}”`);
  }
  if (constraintBits.length > 0) {
    paras.push(
      `Letter or spelling filters apply: answers must ${constraintBits.join(' and ')}. Use that as a brainstorming grid — list candidates that fit the filter first, then rank them by how uncommon they feel.`
    );
  } else if (shape.isListConstraint) {
    paras.push(
      `This prompt stacks extra constraints beyond the topic itself. Treat each filter as a hard gate: a clever answer that breaks a rule still misses.`
    );
  }

  if (shape.foodCue) {
    paras.push(
      `Food and drink prompts reward regional dishes, lesser-known preparations, and specific named items over generic staples like “rice” or “pizza.”`
    );
  } else if (shape.placeCue) {
    paras.push(
      `Place prompts usually bury tourist capitals in the shallow band. Dig into secondary cities, territories, and places that satisfy every geographic constraint in the question.`
    );
  } else if (shape.animalCue) {
    paras.push(
      `Creature prompts often accept scientific or regional names when they match the bank. Household pets and safari poster animals are the easy shallow hits.`
    );
  } else if (shape.sportCue) {
    paras.push(
      `Sports prompts punish the first franchise or superstar you think of. Look for short-lived teams, niche competitions, or the exact statistic/format the wording asks for.`
    );
  } else if (shape.scienceCue) {
    paras.push(
      `Science and medical wording favors precise labels. Everyday synonyms can miss if the bank expects the technical term.`
    );
  } else if (shape.mediaCue) {
    paras.push(
      `Media prompts bury blockbusters in plankton. Side titles, short-run shows, and deep-cut works usually sit rarer when they are in the bank.`
    );
  } else {
    paras.push(
      `Start by naming three obvious answers for “${shape.subject},” then deliberately discard them and brainstorm from a different angle — that habit is what separates shallow scores from deep cuts.`
    );
  }

  return paras;
}

function buildRarity(q: ArchiveQuestion, shape: PromptShape): string[] {
  return [
    `On ${q.packTitle}, Plankton and Too Clever answers are the labels almost everyone types in the first few seconds — still valid, but shallow on the depth meter. Schooler and Rare sit in the middle; Deep Cut and One in a Krillion are the labels few players find.`,
    shape.isListConstraint
      ? `Because this prompt has extra filters, many “clever” answers fail the rule check entirely. A rare-feeling label that violates a letter or category constraint is worth zero — validate the constraint before chasing obscurity.`
      : `For “${shape.subject},” expect household / textbook / chart-topping examples to score shallow, while specialized, regional, or short-lived examples dig deeper when the curated bank includes them.`,
    `This archive page never lists the accepted set. Open ${q.packTitle} and submit live to see which tier your guess actually lands in.`,
  ];
}

function buildFaqs(q: ArchiveQuestion, shape: PromptShape): ArchiveGuideFaq[] {
  return [
    {
      question: `What is the Krillion question “${q.prompt}”?`,
      answer: `It is a curated prompt from ${q.packTitle} in the ${q.categoryLabel} archive. You answer in-game; this page explains how to think about it without publishing the answer list.`,
    },
    {
      question: `Are the answers for “${q.prompt}” posted here?`,
      answer: `No. Krillion Archive question pages are anti-spoiler. Accepted labels, point values, and rarity tiers stay inside ${q.packTitle} so play stays fair.`,
    },
    {
      question: `How do I find a rare answer for this prompt?`,
      answer: shape.startsWith
        ? `Brainstorm candidates that start with “${shape.startsWith},” skip the first few household names, then test livelier picks in ${q.packTitle}.`
        : `Skip the first three ideas everyone shares for “${shape.subject}.” Dig into specialized, regional, or short-lived examples, then confirm rarity by playing ${q.packTitle}.`,
    },
    {
      question: `Which Krillion mode includes this question?`,
      answer: `${q.packTitle} — open that mode from this page to submit an answer and see its rarity tier live.`,
    },
    {
      question: `Does every valid answer score the same?`,
      answer: `No. Valid answers land on a rarity ladder from Plankton (shallow) up to One in a Krillion (100 pts). Rarity is curated per prompt inside the pack bank.`,
    },
  ];
}

/**
 * Deterministic, prompt-aware unique guide for archive /q pages.
 * Never includes answers, tiers, or point labels from a bank.
 */
export function buildArchiveQuestionGuide(
  q: ArchiveQuestion
): ArchiveQuestionGuide {
  const shape = parsePromptShape(q.prompt);
  const playbook = CATEGORY_PLAYBOOK[q.category];
  const approachParagraphs = buildApproach(q, shape);

  const constraintSummary = [
    shape.startsWith ? `starts with ${shape.startsWith}` : '',
    shape.endsWith ? `ends with ${shape.endsWith}` : '',
    shape.contains ? `contains ${shape.contains}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  const metaDescription = constraintSummary
    ? `Strategy guide for “${q.prompt}” in ${q.packTitle} (${constraintSummary}). Anti-spoiler tips for rarity thinking — no answer list.`
    : `How to approach “${q.prompt}” in ${q.packTitle}: ${q.categoryLabel} playbook, rarity mindset, and fair-play tips — no spoilers.`;

  return {
    metaDescription,
    approachHeading: 'How to approach this prompt',
    approachParagraphs,
    playbookHeading: playbook.heading,
    playbookParagraphs: [
      ...playbook.paragraphs,
      `Related ${q.categoryLabel.toLowerCase()} prompts in the archive share this pack family — compare wording carefully; a nearby question can ask for a different noun entirely.`,
    ],
    rarityHeading: 'Rarity mindset (no spoilers)',
    rarityParagraphs: buildRarity(q, shape),
    faqs: buildFaqs(q, shape),
  };
}
