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

// 1. Colored Dropdown Badges on key fields
const fieldConfigs = [
  {
    collection: 'tasks',
    field: 'status',
    choices: [
      { text: 'Por hacer', value: 'todo', color: '#f59e0b' },
      { text: 'En progreso', value: 'in_progress', color: '#2563eb' },
      { text: 'Completada', value: 'done', color: '#16a34a' },
    ],
  },
  {
    collection: 'hotmart_candidates',
    field: 'status',
    choices: [
      { text: 'Candidato', value: 'candidate', color: '#64748b' },
      { text: 'Seleccionado', value: 'selected', color: '#2563eb' },
      { text: 'En Test Ads', value: 'testing', color: '#f59e0b' },
      { text: 'Ganador', value: 'winner', color: '#16a34a' },
      { text: 'Descartado', value: 'discarded', color: '#dc2626' },
    ],
  },
  {
    collection: 'affiliate_programs',
    field: 'silo',
    choices: [
      { text: 'Software B2B', value: 'software', color: '#2563eb' },
      { text: 'IA y Automatización', value: 'ai', color: '#7c3aed' },
      { text: 'Cursos / Formación', value: 'courses', color: '#16a34a' },
    ],
  },
  {
    collection: 'affiliate_programs',
    field: 'status',
    choices: [
      { text: 'Activo', value: 'active', color: '#16a34a' },
      { text: 'Pendiente', value: 'pending', color: '#f59e0b' },
      { text: 'Pausado', value: 'paused', color: '#64748b' },
      { text: 'Expirado', value: 'expired', color: '#dc2626' },
    ],
  },
  {
    collection: 'editorial_calendar',
    field: 'status',
    choices: [
      { text: 'Borrador', value: 'draft', color: '#64748b' },
      { text: 'Aprobado', value: 'approved', color: '#2563eb' },
      { text: 'Publicado', value: 'published', color: '#16a34a' },
    ],
  },
];

for (const cfg of fieldConfigs) {
  await api(`/fields/${cfg.collection}/${cfg.field}`, token, {
    method: 'PATCH',
    body: JSON.stringify({
      meta: {
        interface: 'select-dropdown',
        options: { choices: cfg.choices },
        display: 'labels',
        display_options: { showAsDot: true, choices: cfg.choices },
      },
    }),
  });
}
console.log('Configured colored badges on 5 status/silo fields.');

// 2. Kanban Presets for tasks & hotmart_candidates
const presets = (await api('/presets?limit=-1', token)).data;
async function ensureKanban(collection, groupField, titleField, textField) {
  const existing = presets.find((p) => p.collection === collection && p.bookmark === null && p.user === null);
  const payload = {
    collection,
    layout: 'kanban',
    layout_options: {
      kanban: {
        groupField,
        titleField,
        textField,
      },
    },
  };
  if (existing) {
    await api(`/presets/${existing.id}`, token, { method: 'PATCH', body: JSON.stringify(payload) });
  } else {
    await api('/presets', token, { method: 'POST', body: JSON.stringify(payload) });
  }
}

await ensureKanban('tasks', 'status', 'title', 'notes');
await ensureKanban('hotmart_candidates', 'status', 'name', 'category');
console.log('Configured Kanban drag-and-drop views for tasks & hotmart_candidates.');

// 3. Executive Dashboard in Directus Insights
const dashboards = (await api('/dashboards?limit=-1', token)).data;
let dash = dashboards.find((d) => d.name === 'Martillo Azul — Command Center');
if (!dash) {
  dash = (
    await api('/dashboards', token, {
      method: 'POST',
      body: JSON.stringify({
        name: 'Martillo Azul — Command Center',
        icon: 'rocket_launch',
        note: 'KPIs en vivo de afiliados, candidatos Hotmart, tareas y calendario editorial.',
        color: '#1d4ed8',
      }),
    })
  ).data;

  const panels = [
    {
      dashboard: dash.id,
      name: 'Programas Activos',
      icon: 'link',
      color: '#16a34a',
      show_header: true,
      type: 'metric',
      position_x: 1,
      position_y: 1,
      width: 8,
      height: 6,
      options: {
        collection: 'affiliate_programs',
        field: 'id',
        function: 'count',
        filter: { status: { _eq: 'active' } },
      },
    },
    {
      dashboard: dash.id,
      name: 'Tareas Pendientes',
      icon: 'checklist',
      color: '#f59e0b',
      show_header: true,
      type: 'metric',
      position_x: 9,
      position_y: 1,
      width: 8,
      height: 6,
      options: {
        collection: 'tasks',
        field: 'id',
        function: 'count',
        filter: { status: { _eq: 'todo' } },
      },
    },
    {
      dashboard: dash.id,
      name: 'Candidatos Hotmart',
      icon: 'local_fire_department',
      color: '#dc2626',
      show_header: true,
      type: 'metric',
      position_x: 17,
      position_y: 1,
      width: 8,
      height: 6,
      options: {
        collection: 'hotmart_candidates',
        field: 'id',
        function: 'count',
      },
    },
    {
      dashboard: dash.id,
      name: 'Posts Publicados',
      icon: 'campaign',
      color: '#2563eb',
      show_header: true,
      type: 'metric',
      position_x: 25,
      position_y: 1,
      width: 8,
      height: 6,
      options: {
        collection: 'editorial_calendar',
        field: 'id',
        function: 'count',
        filter: { status: { _eq: 'published' } },
      },
    },
  ];
  await api('/panels', token, { method: 'POST', body: JSON.stringify(panels) });
  console.log('Created Insights dashboard with 4 live KPI panels.');
} else {
  console.log('Insights dashboard already exists.');
}

// 4. 1-Click Manual Flow on hotmart_candidates ("Marcar como Ganador")
const flows = (await api('/flows?limit=-1', token)).data;
let flow = flows.find((f) => f.name === 'Marcar Candidato como Ganador');
if (!flow) {
  flow = (
    await api('/flows', token, {
      method: 'POST',
      body: JSON.stringify({
        name: 'Marcar Candidato como Ganador',
        icon: 'emoji_events',
        color: '#16a34a',
        description: 'Marca los candidatos seleccionados de Hotmart como winner con 1 clic.',
        status: 'active',
        trigger: 'manual',
        accountability: 'all',
        options: {
          collections: ['hotmart_candidates'],
          location: 'both',
        },
      }),
    })
  ).data;

  const op = (
    await api('/operations', token, {
      method: 'POST',
      body: JSON.stringify({
        flow: flow.id,
        name: 'Actualizar estado a winner',
        key: 'mark_winner',
        type: 'item-update',
        position_x: 19,
        position_y: 1,
        options: {
          collection: 'hotmart_candidates',
          key: '{{$trigger.body.keys}}',
          payload: { status: 'winner' },
        },
      }),
    })
  ).data;

  await api(`/flows/${flow.id}`, token, {
    method: 'PATCH',
    body: JSON.stringify({ operation: op.id }),
  });
  console.log('Created 1-click Manual Flow on hotmart_candidates.');
} else {
  console.log('Manual Flow already exists.');
}

console.log('Directus interactive UX setup complete!');
