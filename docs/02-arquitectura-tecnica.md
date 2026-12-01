# 02 — Arquitectura Técnica Open Source

## 1. Stack Seleccionado (Estándares de la Industria)

Todo el stack prioriza **costo fijo \$0**, **cero mantenimiento de servidores**, **máxima velocidad (Core Web Vitals)** y **herramientas open source**:

| Capa | Herramienta Open Source / Estándar | Justificación |
| :--- | :--- | :--- |
| **Framework Web** | **Astro** (SSG + Content Collections) | HTML estático puro, 0 KB de JS por defecto, soporte nativo de Markdown/MDX e i18n (`/es/`, `/en/`). |
| **Estilos / UI** | **Tailwind CSS** | Estándar de la industria, rápido para construir tablas comparativas, tarjetas de oferta y CTAs responsivos. |
| **Hosting & CDN** | **Cloudflare Pages** | Tier gratuito generoso, SSL automático, despliegue continuo desde GitHub, red edge global. |
| **Gestión de Enlaces** | **Registro centralizado + `/go/<slug>`** (Cloudflare `_redirects` / Pages Functions) | Un solo archivo controla todos los enlaces de afiliado; cambiar un link roto o expirado actualiza todo el sitio en segundos. |
| **SEO Técnico** | `@astrojs/sitemap` + JSON-LD (`Review`, `FAQPage`, `BreadcrumbList`) + `hreflang` | Indexación limpia en Google y soporte bilingüe correcto. |
| **Analítica** | **Cloudflare Web Analytics** + **Umami** (open source, opcional) | Privacidad sin banners invasivos y tracking de eventos de clic en `/go/*`. |
| **Newsletter** | **Brevo / MailerLite** (tier gratuito) o **Listmonk** (open source) | Captura de leads sin construir infraestructura de correo propia. |

## 2. Estructura de Rutas e Internacionalización (`i18n`)

```text
martilloazul.com/
├── es/                          # Español (idioma principal)
│   ├── software/                # Silo 1: SaaS & B2B
│   ├── ia-automatizacion/       # Silo 2: IA y Automatización
│   ├── cursos/                  # Silo 3: Formación High-Ticket
│   └── comparativas/            # Páginas "X vs Y" y "Mejores X"
├── en/                          # Inglés (localizado)
│   ├── software/
│   ├── ai-automation/
│   ├── courses/
│   └── comparisons/
└── go/                          # Redirecciones de afiliados (302 + nofollow/sponsored)
    ├── <slug>-es
    └── <slug>-en
```

## 3. Sistema Centralizado de Enlaces de Afiliado (`/go/`)

**Problema que resuelve:** Nunca escribir URLs de afiliado directamente dentro de los artículos Markdown. Si un programa cambia de red o expira, el sitio pierde dinero silenciosamente.

**Diseño estándar:**
- Archivo fuente único (ej. `src/data/affiliates.json` o `affiliates.yaml`) con:
  - `slug`: identificador único.
  - `network`: PartnerStack, Impact, Hotmart, etc.
  - `urls`: `{ "es": "https://...", "en": "https://..." }`.
  - `status`: `active` | `paused` | `expired`.
  - `last_checked`: fecha de última verificación.
- En build time, Astro genera el archivo `_redirects` de Cloudflare Pages con código **302 (Temporal)** para evitar que el navegador cachee permanentemente un enlace de afiliado.
- Todos los enlaces salientes llevan `rel="nofollow sponsored noopener"`.
- **Automatización futura:** GitHub Action semanal que verifica códigos HTTP de todos los enlaces en `affiliates.json` y alerta si alguno devuelve 404/500.

## 4. Cumplimiento Legal y Confianza (Obligatorio)

Para evitar bloqueos de redes de afiliados, cuentas de Ads o multas regulatorias:
- **Divulgación de Afiliados (FTC / UE):** Aviso visible en la parte superior de cada reseña/comparativa indicando que los enlaces pueden generar comisión sin costo extra para el usuario.
- **Páginas obligatorias:** `/es/aviso-afiliados`, `/es/privacidad`, `/es/contacto` (y sus equivalentes en `/en/`).
- **Sin promesas falsas:** Precios con fecha de actualización y advertencia de que pueden variar según el proveedor.
