# 08 — Agente IA Autónomo de Contenido (GitHub Actions + Gemini API)

## 1. Arquitectura (`#Open Source First`, \$0 RAM en `e2-micro`)

```text
[Cron Semanal / 1-Clic workflow_dispatch]
                │
                ▼
  [scripts/ai-content-agent.mjs]
   ├── Lee src/data/affiliates.json (solo slugs activos)
   ├── Lee src/content/guides/ (evita duplicados)
   └── Llama a Gemini API → genera es-*.md + en-*.md + borrador LinkedIn
                │
                ▼
         [npm run build] (compuerta Zod + Astro SSG)
                │
                ▼
   [Pull Request automático en GitHub] ──► (Tú haces Merge en 1 clic) ──► [Cloudflare Pages]
```

## 2. Activación (1 solo paso)

Agrega el secreto **`GEMINI_API_KEY`** en tu repositorio de GitHub:
- `https://github.com/danny185/martilloazul/settings/secrets/actions` → **New repository secret** → Name: `GEMINI_API_KEY`.

Con eso puedes ejecutarlo manualmente desde la pestaña **Actions → AI Content Agent (Weekly PR) → Run workflow** o dejar que corra solo cada martes.
