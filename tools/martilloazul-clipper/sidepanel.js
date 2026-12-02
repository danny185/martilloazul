const $ = (id) => document.getElementById(id);

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function showStatus(msg, isError = false) {
  const el = $('status');
  el.textContent = msg;
  el.className = `status ${isError ? 'err' : 'ok'}`;
}

async function loadConfig() {
  const saved = await chrome.storage.local.get(['directusUrl', 'directusEmail', 'directusPassword']);
  if (saved.directusUrl) $('directusUrl').value = saved.directusUrl;
  if (saved.directusEmail) $('directusEmail').value = saved.directusEmail;
  if (saved.directusPassword) $('directusPassword').value = saved.directusPassword;
}

$('saveCfg').addEventListener('click', async () => {
  await chrome.storage.local.set({
    directusUrl: $('directusUrl').value.trim().replace(/\/$/, ''),
    directusEmail: $('directusEmail').value.trim(),
    directusPassword: $('directusPassword').value,
  });
  showStatus('Configuración guardada.');
});

$('fillTab').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;
  const cleanTitle = (tab.title || '').split('|')[0].split('-')[0].trim();
  $('name').value = cleanTitle;
  $('slug').value = slugify(cleanTitle);
  if (tab.url && tab.url.startsWith('http')) {
    $('urlEs').value = tab.url;
  }
  showStatus('Datos leídos de la pestaña activa.');
});

$('name').addEventListener('input', () => {
  if (!$('slug').dataset.edited) {
    $('slug').value = slugify($('name').value);
  }
});
$('slug').addEventListener('input', () => {
  $('slug').dataset.edited = '1';
});

$('clipForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const baseUrl = $('directusUrl').value.trim().replace(/\/$/, '');
  const email = $('directusEmail').value.trim();
  const password = $('directusPassword').value;

  try {
    showStatus('Conectando con Directus...');
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!loginRes.ok) throw new Error(`Login falló (${loginRes.status})`);
    const { data: auth } = await loginRes.json();

    const payload = {
      name: $('name').value.trim(),
      slug: $('slug').value.trim(),
      silo: $('silo').value,
      network: $('network').value,
      status: 'active',
      url_es: $('urlEs').value.trim(),
      url_en: $('urlEn').value.trim() || $('urlEs').value.trim(),
      approval_priority: 1,
      approval_speed: '1 - Aprobado (Clipper)',
      last_checked: new Date().toISOString().slice(0, 10),
    };

    const createRes = await fetch(`${baseUrl}/items/affiliate_programs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${auth.access_token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!createRes.ok) {
      const errText = await createRes.text();
      throw new Error(`Error al guardar (${createRes.status}): ${errText}`);
    }

    showStatus(`Guardado en Directus: /go/${payload.slug}-es`);
    $('clipForm').reset();
    delete $('slug').dataset.edited;
  } catch (err) {
    showStatus(err.message, true);
  }
});

loadConfig();
