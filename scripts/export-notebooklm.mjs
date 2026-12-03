import fs from 'node:fs';
import path from 'node:path';

const inputFile = process.argv[2] ?? 'hotmart-productos-2026-12-02.json';
const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), inputFile), 'utf-8'));

const lines = [
  '# Catálogo Hotmart — Martillo Azul (Construye tu mundo)',
  '',
  `Fecha de corte: ${new Date().toISOString().slice(0, 10)} · Total: ${raw.length} productos.`,
  '',
];

for (const [idx, p] of raw.entries()) {
  const rec = (p.commissions || [])
    .map((c) => c.recurringCommission)
    .filter(Boolean)
    .join(', ');

  lines.push(`## ${idx + 1}. ${p.name}`);
  lines.push(`- **Temperatura:** ${p.temperature ?? 0}° | **Blueprint:** ${p.blueprint ?? 'N/A'} | **Rating:** ${p.rating ?? 0}`);
  lines.push(`- **Precio:** ${p.price} | **Comisión:** ${p.commission}${rec ? ` | **Recurrente:** ${rec}` : ''}`);
  lines.push(`- **Tipo:** ${p.productType || 'N/A'} | **Afiliación:** ${p.affiliationType || 'N/A'} | **Idioma:** ${p.language || 'N/A'}`);
  if (p.tags?.length) lines.push(`- **Tags:** ${p.tags.join(', ')}`);
  if (p.affiliationRules) lines.push(`- **Reglas de afiliación:** ${p.affiliationRules.replace(/\s+/g, ' ').trim()}`);
  if (p.description) lines.push(`- **Descripción:** ${p.description.replace(/\s+/g, ' ').trim().slice(0, 700)}`);
  lines.push('');
}

const outPath = path.join(process.cwd(), 'docs', 'catalogo-notebooklm.md');
fs.writeFileSync(outPath, lines.join('\n'), 'utf-8');
console.log(`Generated ${outPath} (${fs.statSync(outPath).size} bytes)`);
