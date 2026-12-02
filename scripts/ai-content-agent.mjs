import fs from 'node:fs';
import path from 'node:path';

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';

if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const rootDir = process.cwd();
const affiliates = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'data', 'affiliates.json'), 'utf-8')
);
const guidesDir = path.join(rootDir, 'src', 'content', 'guides');
const existingFiles = fs.readdirSync(guidesDir).filter((f) => f.endsWith('.md'));

const activeAffiliates = affiliates
  .filter((a) => a.status === 'active')
  .map((a) => ({ slug: a.slug, name: a.name, silo: a.silo }));

const today = new Date().toISOString().slice(0, 10);

const prompt = `You are the editorial AI agent for Martillo Azul (martilloazul.com), a bilingual (ES/EN) affiliate comparison site.

Active affiliate programs (ONLY use slugs from this list):
${JSON.stringify(activeAffiliates, null, 2)}

Existing guide filenames (DO NOT duplicate these topics):
${JSON.stringify(existingFiles, null, 2)}

Task:
1. Pick ONE high-commercial-intent comparison or "Best X for Y" topic not yet covered, using 2-3 active affiliate slugs from the same silo.
2. Generate BOTH a Spanish guide and a localized English guide in strict JSON with this exact schema:
{
  "silo": "software" | "ai" | "courses",
  "urlSlugEs": "kebab-case-spanish-slug",
  "urlSlugEn": "kebab-case-english-slug",
  "primaryAffiliateSlug": "one-active-slug",
  "es": {
    "title": "...",
    "description": "...",
    "verdict": "...",
    "primaryCtaLabel": "...",
    "bodyMarkdown": "## ... (use /go/<slug>-es links)"
  },
  "en": {
    "title": "...",
    "description": "...",
    "verdict": "...",
    "primaryCtaLabel": "...",
    "bodyMarkdown": "## ... (use /go/<slug>-en links)"
  },
  "linkedinPostEs": "Short high-value LinkedIn post linking to https://martilloazul.com/es/<silo-segment>/<urlSlugEs>/"
}
Return ONLY valid JSON, no markdown code fences.`;

const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' },
    }),
  }
);

if (!res.ok) {
  console.error(`Gemini API error: ${res.status}`, await res.text());
  process.exit(1);
}

const data = await res.json();
const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
if (!rawText) {
  console.error('Empty response from Gemini API.');
  process.exit(1);
}

const generated = JSON.parse(rawText);

function buildMarkdown(lang, entry, urlSlug, alternateSlug) {
  const esc = (s) => String(s ?? '').replace(/"/g, '\\"');
  return `---
title: "${esc(entry.title)}"
description: "${esc(entry.description)}"
lang: "${lang}"
silo: "${generated.silo}"
urlSlug: "${urlSlug}"
alternateSlug: "${alternateSlug}"
updatedAt: "${today}"
verdict: "${esc(entry.verdict)}"
primaryAffiliateSlug: "${generated.primaryAffiliateSlug}"
primaryCtaLabel: "${esc(entry.primaryCtaLabel)}"
---

${entry.bodyMarkdown.trim()}
`;
}

const esPath = path.join(guidesDir, `es-${generated.urlSlugEs}.md`);
const enPath = path.join(guidesDir, `en-${generated.urlSlugEn}.md`);

fs.writeFileSync(esPath, buildMarkdown('es', generated.es, generated.urlSlugEs, generated.urlSlugEn), 'utf-8');
fs.writeFileSync(enPath, buildMarkdown('en', generated.en, generated.urlSlugEn, generated.urlSlugEs), 'utf-8');

fs.writeFileSync(
  path.join(rootDir, '.pr-linkedin-draft.txt'),
  generated.linkedinPostEs ?? '',
  'utf-8'
);

console.log(`Generated:\n- ${esPath}\n- ${enPath}`);
