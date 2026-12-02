const BASE_URL = process.env.DIRECTUS_URL ?? 'http://localhost:8055';
const EMAIL = process.env.DIRECTUS_EMAIL ?? 'contacto@martilloazul.com';
const PASSWORD = process.env.DIRECTUS_PASSWORD ?? 'martilloazul-dev-2026';

async function waitForHealth() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`${BASE_URL}/server/health`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error('Directus did not become healthy.');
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
  if (!res.ok) throw new Error(`${options.method ?? 'GET'} ${endpoint} -> ${res.status}: ${text}`);
  return data;
}

await waitForHealth();
const login = await api('/auth/login', null, {
  method: 'POST',
  body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
});
const token = login.data.access_token;

const cols = (await api('/collections', token)).data.map((c) => c.collection);
if (!cols.includes('tasks')) {
  await api('/collections', token, {
    method: 'POST',
    body: JSON.stringify({
      collection: 'tasks',
      meta: { icon: 'checklist' },
      schema: {},
      fields: [
        { field: 'id', type: 'integer', schema: { is_primary_key: true, has_auto_increment: true }, meta: { hidden: true } },
        { field: 'priority', type: 'integer', schema: { default_value: 2 } },
        { field: 'title', type: 'string', schema: { is_nullable: false } },
        { field: 'category', type: 'string', schema: { default_value: 'hotmart' } },
        { field: 'status', type: 'string', schema: { default_value: 'todo' } },
        { field: 'action_url', type: 'text' },
        { field: 'notes', type: 'text' },
      ],
    }),
  });
  console.log('Created collection: tasks');
}

const existing = (await api('/items/tasks?limit=-1', token)).data;
if (existing.length === 0) {
  const tasks = [
    {
      priority: 1,
      title: 'Afiliarse a Inmersión Claude Code Expert (50° | $27 -> $19.06)',
      category: 'hotmart',
      status: 'todo',
      action_url: 'https://app.hotmart.com/market/details?producerUcode=3162f52c-3934-4a03-9b97-7e359b9acd4e&productUcode=9bcc80f6-5839-4441-95f2-1e680da9a167&bookmarked=false&searchId=a2eda2e8-ea74-4891-894e-dd8317e8cd59',
      notes: 'Verificar checkout limpio, Order Bump y copiar HotLink de checkout.',
    },
    {
      priority: 1,
      title: 'Configurar Pixel ID 1780239706377656 + Token CAPI en Hotmart',
      category: 'hotmart',
      status: 'todo',
      action_url: 'https://app.hotmart.com/tools/pixel',
      notes: 'Activar eventos InitiateCheckout y Purchase para Inmersión Claude Code Expert.',
    },
    {
      priority: 1,
      title: 'Agregar PUBLIC_META_PIXEL_ID=1780239706377656 en Cloudflare Pages',
      category: 'infra',
      status: 'todo',
      action_url: 'https://dash.cloudflare.com/',
      notes: 'Workers & Pages -> martilloazul -> Settings -> Environment variables.',
    },
    {
      priority: 2,
      title: 'Revisar aprobación de Hostinger y Cloudways',
      category: 'affiliates',
      status: 'todo',
      action_url: 'https://www.hostinger.com/affiliates',
      notes: 'Al aprobarse, pegar URLs en src/data/affiliates.json.',
    },
    {
      priority: 2,
      title: 'Publicar Día 2 de LinkedIn (Hostinger vs Cloudways vs DigitalOcean)',
      category: 'linkedin',
      status: 'todo',
      action_url: 'https://www.linkedin.com/company/martillo-azul',
      notes: 'Copy listo en docs/06-calendario-semana-1.md.',
    },
  ];
  await api('/items/tasks', token, { method: 'POST', body: JSON.stringify(tasks) });
  console.log(`Seeded ${tasks.length} tasks.`);
} else {
  console.log(`tasks already has ${existing.length} rows.`);
}
