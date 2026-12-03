import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = process.env.DIRECTUS_URL ?? 'https://admin.martilloazul.com';
const EMAIL = process.env.DIRECTUS_EMAIL ?? 'contacto@martilloazul.com';
const PASSWORD = process.env.DIRECTUS_PASSWORD ?? 'martilloazul-dev-2026';
const DEFAULT_PIXEL = process.env.PUBLIC_META_PIXEL_ID ?? '1780239706377656';

const outPath = path.join(process.cwd(), 'src', 'data', 'campaign-landings.json');

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

try {
  const loginRes = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
    signal: AbortSignal.timeout(8000),
  });
  if (!loginRes.ok) throw new Error(`Login HTTP ${loginRes.status}`);
  const { data: auth } = await loginRes.json();
  const h = { Authorization: `Bearer ${auth.access_token}` };

  const [campsRes, prodsRes] = await Promise.all([
    fetch(`${BASE_URL}/items/campaigns?filter[status][_neq]=killed&limit=-1`, { headers: h }),
    fetch(`${BASE_URL}/items/hotmart_candidates?limit=-1`, { headers: h }),
  ]);

  const campaigns = (await campsRes.json()).data ?? [];
  const products = (await prodsRes.json()).data ?? [];
  const prodById = new Map(products.map((p) => [p.id, p]));

  const landings = [];
  for (const c of campaigns) {
    const campaignSlug = slugify(c.slug || c.name);
    const ids = Array.isArray(c.product_ids) && c.product_ids.length
      ? c.product_ids
      : c.product_id
        ? [c.product_id]
        : [];

    for (const pid of ids) {
      const p = prodById.get(Number(pid));
      if (!p || !p.hotlink || !p.hotlink.trim()) continue;
      landings.push({
        campaignSlug,
        campaignName: c.name,
        theme: c.theme || 'evergreen',
        productSlug: slugify(p.name),
        productName: p.name,
        category: p.category || 'Formación Online',
        priceUsd: p.price_usd || 0,
        hotlink: p.hotlink.trim(),
        pixelId: DEFAULT_PIXEL,
        notes: c.notes || '',
      });
    }
  }

  fs.writeFileSync(outPath, JSON.stringify(landings, null, 2) + '\n', 'utf-8');
  console.log(`Synced ${landings.length} themed campaign landing(s) to src/data/campaign-landings.json`);
} catch (err) {
  console.warn(`Skipping Directus campaign sync (${err.message}); keeping existing campaign-landings.json.`);
  if (!fs.existsSync(outPath)) {
    fs.writeFileSync(outPath, '[]\n', 'utf-8');
  }
}
