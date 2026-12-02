import fs from 'node:fs';

const FILE = process.argv[2] ?? 'hotmart-productos-2026-12-02.json';
const BASE_URL = process.env.DIRECTUS_URL ?? 'http://localhost:8055';
const EMAIL = process.env.DIRECTUS_EMAIL ?? 'contacto@martilloazul.com';
const PASSWORD = process.env.DIRECTUS_PASSWORD ?? 'martilloazul-dev-2026';

const parseNum = (s) =>
  parseFloat(String(s || '').replace(/\./g, '').replace(',', '.').replace(/[^0-9.]/g, '')) || 0;

async function api(endpoint, token, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(`${options.method ?? 'GET'} ${endpoint} -> ${res.status}: ${text}`);
  return data;
}

const raw = JSON.parse(fs.readFileSync(FILE, 'utf-8'));
const candidates = raw
  .filter((i) => String(i.price).includes('US$'))
  .map((i) => {
    const priceUsd = parseNum(i.price);
    const commUsd = parseNum(i.commission);
    const pct = priceUsd ? Math.round((commUsd / priceUsd) * 100) : 0;
    return {
      hotmart_uuid: i.id,
      name: i.name,
      category: (i.categories || []).join(', '),
      temperature: i.temperature ?? 0,
      price_usd: priceUsd,
      commission_usd: commUsd,
      commission_pct: pct,
      market_url: i.marketUrl ?? '',
      hotlink: i.hotlink ?? '',
      status: i.name.toLowerCase().includes('claude code') ? 'selected' : 'candidate',
    };
  })
  .filter((i) => i.temperature >= 25 && i.temperature <= 65 && i.price_usd >= 15 && i.price_usd <= 60 && i.commission_usd >= 14)
  .sort((a, b) => b.temperature - a.temperature);

const login = await api('/auth/login', null, {
  method: 'POST',
  body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
});
const token = login.data.access_token;

const cols = (await api('/collections', token)).data.map((c) => c.collection);
if (!cols.includes('hotmart_candidates')) {
  await api('/collections', token, {
    method: 'POST',
    body: JSON.stringify({
      collection: 'hotmart_candidates',
      meta: { icon: 'local_fire_department' },
      schema: {},
      fields: [
        { field: 'id', type: 'integer', schema: { is_primary_key: true, has_auto_increment: true }, meta: { hidden: true } },
        { field: 'hotmart_uuid', type: 'string', schema: { is_unique: true, is_nullable: false } },
        { field: 'name', type: 'string', schema: { is_nullable: false } },
        { field: 'category', type: 'string' },
        { field: 'temperature', type: 'integer' },
        { field: 'price_usd', type: 'float' },
        { field: 'commission_usd', type: 'float' },
        { field: 'commission_pct', type: 'integer' },
        { field: 'market_url', type: 'text' },
        { field: 'hotlink', type: 'string' },
        { field: 'status', type: 'string', schema: { default_value: 'candidate' } },
      ],
    }),
  });
  console.log('Created collection: hotmart_candidates');
}

const existing = (await api('/items/hotmart_candidates?limit=-1', token)).data;
const byUuid = new Map(existing.map((r) => [r.hotmart_uuid, r]));

for (const c of candidates) {
  const prev = byUuid.get(c.hotmart_uuid);
  if (prev) {
    await api(`/items/hotmart_candidates/${prev.id}`, token, { method: 'PATCH', body: JSON.stringify(c) });
  } else {
    await api('/items/hotmart_candidates', token, { method: 'POST', body: JSON.stringify(c) });
  }
}

const winner = candidates.find((c) => c.status === 'selected');
console.log(`Imported ${candidates.length} Hotmart Crashing candidates into Directus.`);
if (winner) {
  console.log(`WINNER: ${winner.name}`);
  console.log(`MARKET_URL: ${winner.market_url}`);
}
