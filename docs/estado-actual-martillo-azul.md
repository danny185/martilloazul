# Estado Vivo — Martillo Azul (Q1 Pinterest Ads: Velas Artesanales)

**Última actualización:** 2026-12-09  
**Propósito:** Fuente única de verdad vigente para sincronizar **Antigravity ↔ NotebookLM** sin ruido histórico.

---

## 0. Pivote Estratégico Aprobado (Marca y Portal)

- **Identidad y Slogan:** **Martillo Azul — «Construye tu mundo»**.
- **Nuevo Enfoque:** Pivote hacia **Crecimiento Personal y Profesional** con foco práctico en **cursos verificados, proyectos creativos y habilidades digitales**.
- **Modelo de Monetización Híbrido (conservado):** Se mantienen activas las recomendaciones de **herramientas/SaaS de alto payout (`\$50–\$150 USD` CPA o recurrente)** orientadas a crecimiento profesional y productividad (dentro de *Habilidades Digitales e IA* y *Desarrollo Profesional*), combinadas con **cursos y proyectos creativos de Hotmart** (`\$15–\$25 USD` comisión neta).
- **Mercado e Idioma:** **100% Español / LATAM**. Se archiva `/en/` (redirección `301` hacia `/es/`) para reducir el mantenimiento a la mitad.
- **Nueva Estructura de 3 Silos (`/es/`):**
  1. **Proyectos y Emprendimiento** (`/es/proyectos-emprendimiento/`, con `301` desde `/es/emprendimiento-creativo/`, `/es/oficios-emprendimiento/` y `/es/cursos/`) — velas artesanales, manualidades y proyectos desde casa.
  2. **Habilidades Digitales e IA** (`/es/habilidades-digitales-ia/`) — productividad, Claude Code y automatización práctica.
  3. **Desarrollo Profesional** (`/es/desarrollo-profesional/`) — carrera, finanzas prácticas y herramientas para trabajar mejor.
- **Regla de Ejecución:** El pivote del portal se ejecuta en paralelo antes del 26 de diciembre **sin tocar** la landing de Velas (`/es/l/...`), su tracking ni los 6 Pines Variante A ya listos para Q5.
- **Redes Sociales Oficiales (estandarizadas):**
  - Pinterest: `martillo_azul_social`
  - LinkedIn: `martillo-azul-social`
  - Facebook: `martillo.azul.social`
  - Instagram: `martillo.azul.social`
  - YouTube: `martillo.azul.social` (estacionado hasta post-Q5)
  - TikTok: `martillo.azul.social` (estacionado hasta post-Q5)

---

## 1. Infraestructura y Tracking en Producción (100% Verificado)

- **Landing en vivo:** `https://martilloazul.com/es/l/campana-crashing-martillo-azul-q1/velas-artesanales-para-emprender/`
  - Astro 5 SSG + Tailwind v4 + Cloudflare Pages, **0 KB JS** en UI pública, rediseño integral estilo **Stripe clásico** (modo claro forzado `color-scheme: only light`, bandas alternadas, tarjetas elevadas y menú móvil nativo `<details>`).
  - Copy CRO actualizado (`\$30 USD` vs `\$100 USD`, cupón `PROMO70` automático, 4 bullets alineados al temario real, 2 FAQs `<details>`, footer legal completo).
  - Galería 2×2 (*«Lo que aprenderás a crear»*) + bloque *«Por dentro del programa»* con las **6 imágenes permitidas** del Drive del productor optimizadas a WebP (`6–30 kB`, `loading="lazy"`).
  - `npm run preflight`: **`0 error(s), 0 warning(s)`** (commit `889d394` en `main`).
- **HotLink activo (Directus `id: 245`):** `https://go.hotmart.com/C108778684O?ap=2725` (verificado en incógnito: aplica 70% automático → **\$30.00 USD**).
- **Pinterest Business & Tracking:**
  - Dominio `martilloazul.com` verificado (`p:domain_verify = ee6d18205d5b243eb73248e4fee4a1d9`).
  - **Pinterest Tag `2614020064896`** verificado en navegador real: dispara `init` + `addtocart` (`HTTP 200` a `ct.pinterest.com`) y propaga `src=pinterest` + `sck` hasta `pay.hotmart.com`.
  - **Hotmart Pixel (Pinterest):** Configurado con **Ventas realizadas = Sí** (`checkout`) y **Visitas en la Página de Pago = Sí**.

---

## 2. Configuración de Campaña Pinterest Ads (Lista para Encender)

- **Estructura:** 1 campaña de **Conversiones**, **\$7.50 USD/día** (`\$75 USD` asignados de `\$250 USD` Q1), sin prueba A/B formal, enfocada en 1 Pin principal (**Infografía Tip Técnico**).
- **Geografía:** Solo **México, Colombia y Chile** (sin España).
- **URL destino en los 3 Pines (nunca HotLink directo):**
  `https://martilloazul.com/es/l/campana-crashing-martillo-azul-q1/velas-artesanales-para-emprender/?utm_source=pinterest&utm_campaign={campaignid}&utm_content={adid}`
- **Unit Economics reales (tras fees de Hotmart `9.9% + \$0.50`):**
  - Comisión neta: **\$21.22 USD** · CPA Objetivo (ROAS 2x): **\$10.61 USD** · CPC máx. frío: **\$0.16 – \$0.27 USD**.
  - Ventana de evaluación: **3 a 7 días** (conversión diferida en Pinterest). No editar en caliente los primeros días.

### Palabras Clave Aprobadas (22 términos, Exacta/Frase)
`como hacer velas artesanales`, `curso de velas artesanales`, `velas artesanales para emprender`, `curso online velas artesanales`, `taller de velas artesanales`, `como hacer velas para vender`, `negocio de velas artesanales`, `emprender con velas`, `velas de cera de soja`, `velas de soya artesanales`, `hacer velas de soja desde casa`, `velas aromaticas paso a paso`, `como hacer velas aromaticas`, `velas perfumadas artesanales`, `velas con cera de abeja`, `puntos de fusion cera de soja`, `velas decorativas artesanales`, `velas en gel artesanales`, `velas tipo postre`, `velas con suculentas de cera`, `velas en molde de silicona`, `velas geoda artesanales`.

### Palabras Clave Negativas (Obligatorias)
`gratis`, `pdf gratis`, `descargar gratis`, `comestibles`, `velas comestibles`, `velas de arena`, `velas flotantes`, `comprar velas`, `velas al por mayor`.

---

## 3. Reglas Críticas del Productor (Academia Digital DyE)

- **Regla #1:** Material del Drive oficial es **EXCLUSIVO para nuestra landing**; **prohibido** subirlo a anuncios pagos o redes orgánicas.
- **Reglas #2 y #4:** Prohibido usar `velas logo.png` fuera de la landing y prohibido mostrar rostro/videos de la productora.
- **Regla #6:** Prohibido promocionar técnicas no incluidas en el temario (*comestibles*, *arena*, *flotantes*).
- **Compliance Ads:** Cero promesas de ingresos, cero falsa escasez, cero logos de terceros (Hotmart) y rol transparente de afiliado/recomendador.

---

## 4. Creativos y Siguiente Paso

- **Creativo elegido:** Nos quedamos únicamente con **«1. Infografía Tip Técnico (Alto guardado en Pinterest)»** (*3 Errores que Agrietan tus Velas*, **Variante A** editorial plana 2D crema/verde salvia, formato vertical 2:3 — `velas_errores_infografia_1796722180049.jpg`, Drive ID `1cKmAovXPIJ8QWTjwbDjSmfNhUaIOjWAC`).
- **Decisión de calendario (Red Team):** Ángulo Navidad **descartado** (el temario solo tiene 1 lección navideña y diciembre infla CPMs). El lanzamiento pago (`\$7.50/día`, `\$75 USD`) se **reserva para Q5 (26 dic – 5 ene)**.
- **Acción gratuita mientras llega Q5 (9–25 dic, auditada Red Team):**
  - **Pinterest orgánico (6 Pines faceless 2D evergreen):** 9 dic (3 errores que agrietan velas), 12 dic (punto de fusión cera de soja), 15 dic (moldes de silicona), 18 dic (porcentaje de esencia), 21 dic (tipos de ceras), 24 dic (checklist pre-vertido). URL destino con UTMs orgánicos (`?utm_source=pinterest&utm_campaign=organico_pre_q5&utm_content=pin1..pin6`).
  - **LinkedIn orgánico (4 publicaciones de autoridad):** 10 dic (Usar IA vs Automatizar), 14 dic (Zapier vs Make vs n8n enlazando a `/es/ia-automatizacion/make-vs-zapier-vs-n8n/`), 18 dic (ROI de pilotos en USD), 23 dic (Agentes + MCP).
  - **Programador Open Source (Fase 2):** Evaluar **Postiz** en Docker local (no en VPS 1 GB por riesgo OOM) o usar programadores nativos gratuitos de Pinterest/LinkedIn hasta primeras ventas en Q5.
- **Automatización ROAS / Webhooks 24/7 (pospuesta intencionalmente):** Se montará **Cloudflare Worker + D1 + Directus Insights** solo al cruzar **3–5 ventas** (o **ROAS ≥ 1.5x**) o al activar una 2da campaña (*Claude Code* en Meta Ads).
