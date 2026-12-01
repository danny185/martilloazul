# ADR-001: Almacenamiento de Enlaces de Afiliado y Telemetría de Clics

- **Estado:** Aceptado (Fase 1 activa con `affiliates.json`; Fase 2 planificada en Cloudflare D1)
- **Fecha:** 2026-11-30
- **Contexto:** `martilloazul.com` (Astro SSG + Cloudflare Pages)

## 1. Contexto

El sitio necesita gestionar enlaces de afiliado bilingües (`/go/<slug>-es`, `/go/<slug>-en`), evitar enlaces rotos y, a medida que crezca el tráfico, medir clics salientes y **EPC (Earnings Per Click)** por artículo y por silo.

## 2. Decisión Actual (Fase 1 — Cero Sobre-ingeniería)

Mantener `src/data/affiliates.json` en Git compilado a `public/_redirects` (`302`) durante la fase de validación inicial:
- **Costo:** \$0.
- **Latencia:** Redirección directa en el edge de Cloudflare sin cómputo ni cold starts.
- **Mantenimiento:** Cero bases de datos, cero credenciales en runtime.

## 3. Criterios de Activación (Cuándo migrar a Fase 2 — Base de Datos)

Se ejecutará la migración a base de datos cuando se cumpla **cualquiera** de estos umbrales:
1. Más de **50 programas activos** o necesidad de rotar ofertas/cupones con expiración frecuente sin redeploy.
2. Más de **1,000 visitas mensuales orgánicas** donde medir `CTR saliente` y `EPC` por artículo/país sea crítico para optimizar ingresos o activar Paid Ads.
3. Incorporación de múltiples editores o panel operativo.

## 4. Arquitectura Empresarial Objetivo (Fase 2)

**Stack estándar en Cloudflare (sin servidores, tier gratuito):**
- **Frontend SEO:** Astro 100% estático en Cloudflare Pages (sin cambios).
- **Motor de redirección y telemetría:** Cloudflare Pages Function en `functions/go/[slug].ts`.
- **Base de datos:** **Cloudflare D1** (SQLite distribuido en el edge) con migraciones versionadas en `migrations/`.
- **Escritura asíncrona:** Registro de clics vía `context.waitUntil(...)` para no añadir latencia al usuario antes del `302`.
- **Fallback resiliente:** Si D1 no responde o el slug está pausado/inexistente, redirigir limpiamente a `/es/` o `/en/` (nunca HTTP 500).

## 5. Esquema SQL Normalizado (Listo para `migrations/0001_init.sql`)

```sql
CREATE TABLE IF NOT EXISTS affiliate_programs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  silo TEXT NOT NULL CHECK (silo IN ('software', 'ai', 'courses')),
  network TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'expired')),
  url_es TEXT NOT NULL,
  url_en TEXT NOT NULL,
  commission_type TEXT, -- 'recurring' | 'cpa' | 'revshare'
  last_checked_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS click_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  program_slug TEXT NOT NULL,
  locale TEXT NOT NULL CHECK (locale IN ('es', 'en')),
  referer_path TEXT,
  country TEXT,
  utm_source TEXT,
  utm_campaign TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (program_slug) REFERENCES affiliate_programs(slug)
);

CREATE INDEX IF NOT EXISTS idx_clicks_program_date
  ON click_events(program_slug, created_at);

CREATE INDEX IF NOT EXISTS idx_clicks_referer
  ON click_events(referer_path);
```

## 6. Consecuencias y Seguridad

- **Privacidad (GDPR/CCPA):** `click_events` **no almacena IPs, cookies ni PII**, solo métricas agregables (slug, idioma, ruta interna, país ISO y UTMs).
- **Auditoría:** Todo cambio de esquema pasa por PR y migraciones SQL en Git (`wrangler d1 migrations apply`).
