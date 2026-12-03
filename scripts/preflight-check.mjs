const DIRECTUS_URL = process.env.DIRECTUS_URL ?? 'https://admin.martilloazul.com';
const EMAIL = process.env.DIRECTUS_EMAIL ?? 'contacto@martilloazul.com';
const PASSWORD = process.env.DIRECTUS_PASSWORD ?? 'martilloazul-dev-2026';
const SITE_URL = process.env.SITE_URL ?? 'https://martilloazul.com';
const EXPECTED_PIXEL = process.env.PUBLIC_META_PIXEL_ID ?? '1780239706377656';

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

let errors = 0;
let warnings = 0;

function pass(msg) { console.log(`  [OK]   ${msg}`); }
function warn(msg) { console.warn(`  [WARN] ${msg}`); warnings++; }
function fail(msg) { console.error(`  [FAIL] ${msg}`); errors++; }

const loginRes = await fetch(`${DIRECTUS_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
});
if (!loginRes.ok) {
  console.error(`Cannot login to Directus (${loginRes.status})`);
  process.exit(1);
}
const { data: auth } = await loginRes.json();
const h = { Authorization: `Bearer ${auth.access_token}` };

const [campsRes, prodsRes] = await Promise.all([
  fetch(`${DIRECTUS_URL}/items/campaigns?filter[status][_neq]=killed&limit=-1`, { headers: h }),
  fetch(`${DIRECTUS_URL}/items/hotmart_candidates?limit=-1`, { headers: h }),
]);

const campaigns = (await campsRes.json()).data ?? [];
const products = (await prodsRes.json()).data ?? [];
const prodById = new Map(products.map((p) => [p.id, p]));

console.log(`Preflight audit: ${campaigns.length} active campaign(s) against ${SITE_URL}\n`);

for (const c of campaigns) {
  const cSlug = slugify(c.slug || c.name);
  const ids = Array.isArray(c.product_ids) && c.product_ids.length
    ? c.product_ids
    : c.product_id ? [c.product_id] : [];

  console.log(`Campaign: ${c.name} (${cSlug} | ${c.theme})`);
  for (const pid of ids) {
    const p = prodById.get(Number(pid));
    if (!p) {
      fail(`Product ID ${pid} not found in hotmart_candidates`);
      continue;
    }
    const pSlug = slugify(p.name);
    const hl = (p.hotlink || '').trim();
    console.log(` - Product: ${p.name}`);

    // 1. HotLink format check
    if (!hl) {
      fail('Missing HotLink');
    } else if (/app\.hotmart\.com\/market/i.test(hl)) {
      fail(`Wrong link pasted (app.hotmart.com/market requires login): ${hl}`);
    } else if (!/^https:\/\/(go|pay)\.hotmart\.com\//i.test(hl)) {
      warn(`Non-standard Hotmart HotLink domain: ${hl}`);
    } else {
      try {
        const hlRes = await fetch(hl, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(8000) });
        if (hlRes.status === 404 || hlRes.status === 410 || hlRes.status >= 500) {
          fail(`HotLink returned HTTP ${hlRes.status}: ${hl}`);
        } else {
          pass(`HotLink valid & reachable (HTTP ${hlRes.status})`);
        }
      } catch (err) {
        fail(`HotLink unreachable: ${err.message}`);
      }
    }

    // 2. Pixel + CAPI check in DB
    if (p.pixel_capi_configured) {
      pass('Pixel + CAPI marked configured in Directus');
    } else {
      fail('Pixel + CAPI NOT yet marked configured in Directus');
    }

    // 3. Live landing verification
    const liveUrl = `${SITE_URL}/es/l/${cSlug}/${pSlug}/`;
    try {
      const pageRes = await fetch(liveUrl, { signal: AbortSignal.timeout(8000) });
      if (!pageRes.ok) {
        fail(`Live landing HTTP ${pageRes.status}: ${liveUrl}`);
      } else {
        const html = await pageRes.text();
        if (!html.includes('noindex, nofollow')) fail(`Missing noindex, nofollow on ${liveUrl}`);
        if (!html.includes('data-hotmart-cta')) fail(`Missing data-hotmart-cta on ${liveUrl}`);
        if (!html.includes(EXPECTED_PIXEL)) fail(`Missing Meta Pixel ${EXPECTED_PIXEL} on ${liveUrl}`);
        if (html.includes('noindex, nofollow') && html.includes('data-hotmart-cta') && html.includes(EXPECTED_PIXEL)) {
          pass(`Live landing 200 OK + Pixel + UTM CTA verified: ${liveUrl}`);
        }
      }
    } catch (err) {
      fail(`Live landing check failed (${liveUrl}): ${err.message}`);
    }
  }
  console.log('');
}

console.log(`Preflight finished: ${errors} error(s), ${warnings} warning(s).`);
if (errors > 0) process.exit(1);
