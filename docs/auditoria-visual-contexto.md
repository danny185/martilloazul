# Contexto Técnico y Visual Actual — Martillo Azul (`martilloazul.com`)

> Documento consolidado para auditoría visual, UX/CRO y modernización web en NotebookLM.
> Fecha: 2026-12-03

---

## 1. Identidad, Modelo de Negocio y Objetivos

- **Marca:** Martillo Azul
- **Slogan:** *"Construye tu mundo"* / *"Build your world"*
- **Dominio:** `https://martilloazul.com` (bilingüe: `/es/` y `/en/`, 60 páginas estáticas en Cloudflare Pages).
- **Dos motores de ingresos que conviven en el mismo dominio:**
  1. **Portal SEO Editorial de Afiliados (`/es/`, `/en/`, silos y guías comparativas):**
     - 3 Silos: `Software y Hosting`, `IA y Automatización`, `Cursos y Formación`.
     - 9 comparativas pilar bilingües (18 guías) con enlaces centralizados `/go/<slug>-es` y `/go/<slug>-en`.
     - Objetivo visual: proyectar máxima autoridad editorial, confianza, escaneabilidad (tablas comparativas, veredictos claros, CTR hacia enlaces de afiliado) y Core Web Vitals perfectos (LCP, INP, CLS).
  2. **Landings de Crashing para Tráfico Frío de Meta Ads (`/es/l/<campaña>/<producto>/`):**
     - Páginas `noindex, nofollow` sin navegación distractora, con Meta Pixel (`PageView` + `InitiateCheckout`) y passthrough automático de UTMs (`src`/`sck`) hacia checkout Hotmart.
     - Campaña activa Q1 (`campana-crashing-martillo-azul-q1`):
       - *Inmersión Claude Code Expert* (\$27 USD — nicho IA/negocios).
       - *IA Conferencia* (\$19.99 USD — nicho IA/productividad).
       - *Velas artesanales para emprender* (\$30 USD — nicho oficios/emprendimiento).
     - Objetivo visual: velocidad extrema en 4G móvil (`LCP < 0.5s`), claridad inmediata *above-the-fold*, prueba social creíble, fricción cero hacia el CTA y cumplimiento estricto de políticas de Meta Ads.

---

## 2. Stack Técnico Actual y Restricciones No Negociables

- **Framework:** Astro v5 (`astro: ^5.0.0`, generación 100% estática SSG).
- **Estilos:** Tailwind CSS v4 (`tailwindcss: ^4.0.0`, `@tailwindcss/vite: ^4.0.0`).
- **Hosting:** Cloudflare Pages (`$0/mes` costo fijo).
- **Restricciones obligatorias (Red Team):**
  1. **0 KB de JavaScript en UI pública** (prohibido meter React, Vue, Framer Motion, GSAP pesado, Three.js, Lottie o librerías de componentes dependientes de runtime JS). El único JS permitido en producción es el snippet inline del Meta Pixel + passthrough de UTMs en `LandingLayout.astro`.
  2. **Open-Source First:** priorizar librerías/estándares open-source maduros y de bajo peso (ej. `@fontsource/*`, `@tailwindcss/typography`, íconos SVG en build-time como `lucide-astro` o `astro-icon` + `@iconify-json/lucide`, CSS nativo moderno) en lugar de reinventar utilidades o depender de CDNs externos que bloqueen el render.
  3. **Core Web Vitals y Móvil 4G:** todo cambio visual debe mantener `LCP < 0.8s` en portal SEO y `< 0.5s` en landings de Crashing, `CLS = 0`, contraste mínimo WCAG AA (ideal AAA en copy principal).
  4. **Compatibilidad con Temas Estacionales:** el sitio cuenta con `src/lib/landingThemes.ts` (5 temas: `evergreen`, `navidad`, `anonuevo`, `blackfriday`, `halloween` con autodetección por fecha y cinta superior en `BaseLayout` y paleta completa en `LandingLayout`). El rediseño debe convivir limpiamente con este sistema o proponer cómo evolucionarlo sin romper contraste.
  5. **Cumplimiento Meta Ads en Landings:** mantener siempre el descargo de Meta Platforms Inc., enlaces legales (`/es/aviso-afiliados/`, `/es/privacidad/`, `/es/terminos/`) y evitar patrones "spammy" (contadores falsos, popups intrusivos, promesas engañosas).

---

## 3. Diagnóstico del Estado Visual Actual (Código Real)

### 3.1 Tokens CSS (`src/styles/global.css`)
Actualmente solo contiene 7 líneas:
```css
@import "tailwindcss";

@theme {
  --color-brand-primary: #1d4ed8;
  --color-brand-dark: #0f172a;
  --color-brand-accent: #2563eb;
}
```
- **Brechas actuales:** Sin tipografía custom (usa sans-serif genérica del sistema), sin escala tipográfica editorial, sin soporte para Dark Mode (`light-dark()` / `prefers-color-scheme`), sin sistema de sombras/bordes semánticos, sin micro-interacciones CSS ni `View Transitions`.

### 3.2 Layout Principal (`src/layouts/BaseLayout.astro`)
- Header sticky con un cuadrado CSS de `14px` como "logo" (sin isotipo SVG de marca), 3 enlaces de silo y botón de idioma (`EN`/`ES`).
- Menú móvil nativo con `<details>` y carácter crudo `☰` (sin icono SVG ni transición).
- Contenedor `max-w-5xl`, fondo `bg-slate-50`, footer plano de una línea.
- **Brechas actuales:** Sin favicon/logo SVG reconocible, sin breadcrumbs, sin tabla de contenidos, sin diseño diferenciador de autoridad.

### 3.3 Home (`src/pages/es/index.astro`)
- Bloque de aviso de afiliados arriba del hero.
- Hero oscuro básico (`bg-slate-900 rounded-2xl`), título + subtítulo sin CTA primario, sin prueba de criterio editorial ni búsqueda/navegación rápida.
- Grid de 3 tarjetas planas idénticas para los 3 silos (sin íconos, sin badges, sin destacados de guías recientes).

### 3.4 Silos (`src/pages/es/[silo]/index.astro`) y Guías (`src/pages/es/[silo]/[slug].astro`)
- Silos: título + grid 2 columnas de tarjetas de texto plano.
- Guías: `max-w-3xl`, caja de "Veredicto rápido" con botón CTA y cuerpo Markdown estilizado manualmente con selectores arbitrarios (`[&_h2]:mt-8 ...`), **sin `@tailwindcss/typography`**, sin estilo para tablas comparativas en móvil, sin caja de pros/contras, sin callouts, sin índice flotante ni autor/metodología.

### 3.5 Landings de Crashing (`src/layouts/LandingLayout.astro` y `src/pages/es/l/[campaign]/[product].astro`)
- Ya tienen copy CRO auditado (headline, subheadline, badge de prueba social, 4 bullets con `✓`, precio, CTA ancho completo, FAQ en `<details open>`, y footer legal Meta Ads).
- **Brechas visuales actuales:**
  - Son 2 tarjetas apiladas (`max-w-2xl`) sin jerarquía visual fuerte en el precio (el precio tachado vs. promocional es solo un párrafo plano).
  - No hay imagen/mockup visual del producto o sello de garantía SVG que genere confianza instantánea.
  - En temas estacionales oscuros (como `navidad` con fondo `bg-red-950`), la tarjeta blanca contrasta bruscamente y carece de refinamiento tipográfico y visual.
  - Sin barra CTA sticky móvil opcional (CSS puro) ni separadores visuales claros entre propuesta de valor, garantía y FAQ.

---

## 4. Capacidades, Skills y Ecosistema Disponible para Implementar

### 4.1 Skills ya instaladas en el agente técnico
- **`modern-web-guidance`:** guía actualizada de estándares HTML/CSS modernos (CSS `light-dark()`, View Transitions nativas, Scroll-Driven Animations CSS, Container Queries, `@starting-style`, Popover API, `<details>` con `::details-content` y `name` exclusivo para acordeones, accesibilidad, sanitización, formularios).
- **`web-perf`:** auditoría y optimización de Core Web Vitals (LCP, INP, CLS, `fetchpriority`, `content-visibility`, optimización de fuentes e imágenes).

### 4.2 Plugins de diseño disponibles en Marketplace (opcionales)
- **Mobbin:** biblioteca de 600,000+ pantallas reales de apps/webs para tomar patrones probados.
- **Figma / Canva:** creación o inspección de assets visuales, mockups de productos y gráficos OG/sociales.

### 4.3 Ecosistema Open-Source compatible con Astro 5 + Tailwind v4 (0 KB JS)
- **Tipografía self-hosted:** `@fontsource-variable/*` (ej. Plus Jakarta Sans, Inter, Outfit, Fraunces, Instrument Serif, Geist, Bricolage Grotesque) — cero llamadas a Google Fonts, cero FOUT/CLS con `font-display: swap`.
- **Íconos SVG en build-time (0 KB JS):** `lucide-astro` o `astro-icon` + `@iconify-json/lucide` / `@iconify-json/tabler`.
- **Tipografía editorial Markdown:** `@tailwindcss/typography` (plugin oficial Tailwind v4) para guías comparativas y tablas.
- **CSS Moderno 2025–2026 (0 KB JS):**
  - `@view-transition { navigation: auto; }` (Cross-document View Transitions en MPA estático sin JS).
  - CSS Scroll-Driven Animations (`animation-timeline: view()`) con fallback seguro y `@media (prefers-reduced-motion: reduce)`.
  - CSS `light-dark()` + `color-scheme: light dark` para Dark Mode sin JavaScript.
  - Acordeones FAQ exclusivos nativos (`<details name="faq">`) + animación con `interpolate-size: allow-keywords`.
  - Container Queries (`@container`) para tarjetas adaptables en Bento Grids y tablas comparativas.
  - `<picture>` / `astro:assets` (WebP/AVIF + dimensiones explícitas para `CLS = 0`).
