import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = process.env.DIRECTUS_URL ?? 'http://localhost:8055';
const EMAIL = process.env.DIRECTUS_EMAIL ?? 'contacto@martilloazul.com';
const PASSWORD = process.env.DIRECTUS_PASSWORD ?? 'martilloazul-dev-2026';

async function waitForHealth() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`${BASE_URL}/server/health`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error('Directus did not become healthy in time.');
}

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
  if (!res.ok) {
    throw new Error(`${options.method ?? 'GET'} ${endpoint} -> ${res.status}: ${text}`);
  }
  return data;
}

await waitForHealth();
const login = await api('/auth/login', null, {
  method: 'POST',
  body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
});
const token = login.data.access_token;

const existingCols = (await api('/collections', token)).data.map((c) => c.collection);

async function ensureCollection(collection, icon, fields) {
  if (!existingCols.includes(collection)) {
    await api('/collections', token, {
      method: 'POST',
      body: JSON.stringify({
        collection,
        meta: { icon },
        schema: {},
        fields: [
          {
            field: 'id',
            type: 'integer',
            schema: { is_primary_key: true, has_auto_increment: true },
            meta: { hidden: true },
          },
          ...fields,
        ],
      }),
    });
    console.log(`Created collection: ${collection}`);
  } else {
    console.log(`Collection already exists: ${collection}`);
  }
}

await ensureCollection('affiliate_programs', 'link', [
  { field: 'slug', type: 'string', schema: { is_unique: true, is_nullable: false } },
  { field: 'name', type: 'string', schema: { is_nullable: false } },
  { field: 'silo', type: 'string', schema: { is_nullable: false } },
  { field: 'network', type: 'string' },
  { field: 'status', type: 'string', schema: { default_value: 'active' } },
  { field: 'url_es', type: 'string' },
  { field: 'url_en', type: 'string' },
  { field: 'last_checked', type: 'date' },
]);

await ensureCollection('editorial_calendar', 'calendar_month', [
  { field: 'title', type: 'string', schema: { is_nullable: false } },
  { field: 'channel', type: 'string', schema: { default_value: 'linkedin' } },
  { field: 'silo', type: 'string' },
  { field: 'target_url', type: 'string' },
  { field: 'copy', type: 'text' },
  { field: 'status', type: 'string', schema: { default_value: 'draft' } },
  { field: 'published_url', type: 'string' },
]);

await ensureCollection('kpi_snapshots', 'analytics', [
  { field: 'period_date', type: 'date', schema: { is_nullable: false } },
  { field: 'silo', type: 'string', schema: { is_nullable: false } },
  { field: 'visits', type: 'integer', schema: { default_value: 0 } },
  { field: 'outbound_clicks', type: 'integer', schema: { default_value: 0 } },
  { field: 'revenue_usd', type: 'decimal', schema: { default_value: 0 } },
]);

// Seed affiliate_programs
const existingAff = (await api('/items/affiliate_programs?limit=-1', token)).data;
if (existingAff.length === 0) {
  const affiliates = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'src', 'data', 'affiliates.json'), 'utf-8')
  );
  const rows = affiliates.map((a) => ({
    slug: a.slug,
    name: a.name,
    silo: a.silo,
    network: a.network,
    status: a.status,
    url_es: a.urls?.es ?? '',
    url_en: a.urls?.en ?? '',
    last_checked: a.lastChecked ?? '2026-11-30',
  }));
  await api('/items/affiliate_programs', token, {
    method: 'POST',
    body: JSON.stringify(rows),
  });
  console.log(`Seeded ${rows.length} affiliate_programs.`);
} else {
  console.log(`affiliate_programs already has ${existingAff.length} rows.`);
}

// Seed editorial_calendar (Week 1)
const existingCal = (await api('/items/editorial_calendar?limit=-1', token)).data;
if (existingCal.length === 0) {
  const week1 = [
    {
      title: 'Día 1 (Lunes) — Make vs Zapier vs n8n',
      channel: 'linkedin',
      silo: 'ai',
      target_url: 'https://martilloazul.com/es/ia-automatizacion/make-vs-zapier-vs-n8n/',
      status: 'published',
      published_url: 'https://www.linkedin.com/feed/update/urn:li:share:7533399434144030720/',
    },
    {
      title: 'Día 2 (Martes) — Hostinger vs Cloudways vs DigitalOcean',
      channel: 'linkedin',
      silo: 'software',
      target_url: 'https://martilloazul.com/es/software/hostinger-vs-cloudways-vs-digitalocean/',
      status: 'approved',
      published_url: '',
    },
    {
      title: 'Día 3 (Miércoles) — Coursera Plus vs Udemy vs Platzi',
      channel: 'linkedin',
      silo: 'courses',
      target_url: 'https://martilloazul.com/es/cursos/coursera-plus-vs-udemy-vs-platzi/',
      status: 'approved',
      published_url: '',
    },
    {
      title: 'Día 4 (Jueves) — NordVPN vs Proton VPN vs Surfshark',
      channel: 'linkedin',
      silo: 'software',
      target_url: 'https://martilloazul.com/es/software/nordvpn-vs-protonvpn-vs-surfshark/',
      status: 'approved',
      published_url: '',
    },
    {
      title: 'Día 5 (Viernes) — Cursor vs GitHub Copilot vs Windsurf',
      channel: 'linkedin',
      silo: 'ai',
      target_url: 'https://martilloazul.com/es/ia-automatizacion/cursor-vs-github-copilot-vs-windsurf/',
      status: 'approved',
      published_url: '',
    },
  ];
  await api('/items/editorial_calendar', token, {
    method: 'POST',
    body: JSON.stringify(week1),
  });
  console.log(`Seeded ${week1.length} editorial_calendar items.`);
} else {
  console.log(`editorial_calendar already has ${existingCal.length} rows.`);
}

console.log('Directus seed complete!');
