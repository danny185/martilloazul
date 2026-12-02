const BASE_URL = process.env.DIRECTUS_URL ?? 'http://localhost:8055';
const EMAIL = process.env.DIRECTUS_EMAIL ?? 'contacto@martilloazul.com';
const PASSWORD = process.env.DIRECTUS_PASSWORD ?? 'martilloazul-dev-2026';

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

const login = await api('/auth/login', null, {
  method: 'POST',
  body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
});
const token = login.data.access_token;

const existingFields = (await api('/fields/affiliate_programs', token)).data.map((f) => f.field);

const newFields = [
  { field: 'approval_priority', type: 'integer', schema: { default_value: 3 } },
  { field: 'approval_speed', type: 'string' },
  { field: 'signup_url', type: 'string' },
];

for (const f of newFields) {
  if (!existingFields.includes(f.field)) {
    await api('/fields/affiliate_programs', token, { method: 'POST', body: JSON.stringify(f) });
    console.log(`Added field: ${f.field}`);
  }
}

const ranking = {
  // Tier 1: Inmediato / mismo día (programas directos o aprobación automática rápida)
  hostinger: { p: 1, s: '1 - Inmediato (horas)', u: 'https://www.hostinger.com/affiliates' },
  cloudways: { p: 1, s: '1 - Inmediato (horas)', u: 'https://www.cloudways.com/en/affiliate.php' },
  nordvpn: { p: 1, s: '1 - Inmediato (horas)', u: 'https://nordvpn.com/affiliate/' },
  n8n: { p: 1, s: '1 - Inmediato (horas)', u: 'https://n8n.io/affiliates/' },
  platzi: { p: 1, s: '1 - Inmediato (referidos)', u: 'https://platzi.com/' },

  // Tier 2: Rápido (1-3 días vía Impact / PartnerStack)
  surfshark: { p: 2, s: '2 - Rápido (1-3 días)', u: 'https://surfshark.com/affiliate' },
  make: { p: 2, s: '2 - Rápido (1-3 días)', u: 'https://www.make.com/en/partners-directory' },
  clickup: { p: 2, s: '2 - Rápido (1-3 días)', u: 'https://clickup.com/partners/affiliates' },
  datacamp: { p: 2, s: '2 - Rápido (1-3 días)', u: 'https://www.datacamp.com/affiliates' },
  codecademy: { p: 2, s: '2 - Rápido (1-3 días)', u: 'https://www.codecademy.com/affiliates' },
  protonvpn: { p: 2, s: '2 - Rápido (1-3 días)', u: 'https://protonvpn.com/partners' },

  // Tier 3: Revisión manual más estricta (3-7 días)
  'coursera-plus': { p: 3, s: '3 - Revisión manual (3-7 días)', u: 'https://about.coursera.org/affiliates' },
  udemy: { p: 3, s: '3 - Revisión manual (3-7 días)', u: 'https://www.udemy.com/affiliate/' },
  digitalocean: { p: 3, s: '3 - Revisión manual (3-7 días)', u: 'https://www.digitalocean.com/affiliates' },
  notion: { p: 3, s: '3 - Revisión manual (3-7 días)', u: 'https://www.notion.so/affiliates' },
  zapier: { p: 3, s: '3 - Revisión manual (3-7 días)', u: 'https://zapier.com/partner-program' },
  perplexity: { p: 3, s: '3 - Revisión manual (3-7 días)', u: 'https://www.perplexity.ai/' },

  // Tier 4: Sin programa abierto (solo autoridad / comparativa)
  linear: { p: 4, s: '4 - Sin afiliados públicos (autoridad)', u: 'https://linear.app/' },
  cursor: { p: 4, s: '4 - Sin afiliados públicos (autoridad)', u: 'https://www.cursor.com/' },
};

const rows = (await api('/items/affiliate_programs?limit=-1', token)).data;
for (const row of rows) {
  const meta = ranking[row.slug];
  if (!meta) continue;
  await api(`/items/affiliate_programs/${row.id}`, token, {
    method: 'PATCH',
    body: JSON.stringify({
      approval_priority: meta.p,
      approval_speed: meta.s,
      signup_url: meta.u,
    }),
  });
}

console.log(`Updated ${rows.length} affiliate_programs with approval_priority and signup_url.`);
