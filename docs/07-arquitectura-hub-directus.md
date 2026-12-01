# 07 — Hub de Operaciones Open Source (Directus + PostgreSQL + Cloudflare Tunnel)

## 1. Arquitectura Elegida (`#Open Source First`, \$0/mes)

```text
[admin.martilloazul.com]
         │ (SSL automático, 0 puertos abiertos)
         ▼
[Cloudflare Tunnel (cloudflared)] ──► [Directus 11 (Docker, 512MB max)]
                                             │
                                             ├──► [PostgreSQL Gratis (Neon / Supabase)]
                                             └──► [Directus Flow Webhook] ──► [Cloudflare Pages Rebuild]
```

**Ventaja crítica (sin punto único de fallo):**
Si tu `e2-micro` se reinicia o entra en mantenimiento, `https://martilloazul.com` y todas las redirecciones `/go/*` siguen **100% online** en Cloudflare Pages.

---

## 2. Modelo de Datos en Directus (3 Colecciones)

1. **`affiliate_programs`** (reemplaza la edición manual de `affiliates.json`):
   - `slug` (String, Unique)
   - `name` (String)
   - `silo` (`software` | `ai` | `courses`)
   - `network` (`partnerstack` | `impact` | `hotmart` | `direct`)
   - `status` (`pending` | `active` | `paused` | `expired`)
   - `url_es` (String) / `url_en` (String)
   - `commission_notes` (Text)
   - `last_checked` (Date)

2. **`editorial_calendar`** (gestión de redes como `docs/06-calendario-semana-1.md`):
   - `title` (String)
   - `channel` (`linkedin` | `x` | `youtube_shorts` | `newsletter`)
   - `silo` (`software` | `ai` | `courses`)
   - `target_url` (String)
   - `copy` (Text)
   - `scheduled_for` (DateTime)
   - `status` (`draft` | `approved` | `published`)
   - `published_url` (String)

3. **`kpi_snapshots`** (para el Dashboard nativo **Directus Insights**):
   - `period_date` (Date)
   - `silo` (`software` | `ai` | `courses`)
   - `visits` (Integer)
   - `outbound_clicks` (Integer)
   - `revenue_usd` (Decimal)

---

## 3. Despliegue en tu GCP `e2-micro` (10 minutos)

1. **Crear 2 GB de Swap en el `e2-micro`** (protección obligatoria contra OOM en 1 GB RAM):
   ```bash
   sudo fallocate -l 2G /swapfile
   sudo chmod 600 /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
   ```
2. **Crear PostgreSQL gratuito** en [Neon.tech](https://neon.tech) o [Supabase.com](https://supabase.com) y copiar el `DB_CONNECTION_STRING`.
3. **Crear Cloudflare Tunnel** en *Cloudflare Zero Trust → Networks → Tunnels*:
   - Hostname público: `admin.martilloazul.com` → Servicio: `http://directus:8055`.
   - Copiar el `CLOUDFLARE_TUNNEL_TOKEN`.
4. **Levantar el stack:**
   ```bash
   git clone https://github.com/danny185/martilloazul.git
   cd martilloazul/infra/directus
   cp .env.example .env
   nano .env
   docker compose up -d
   ```
5. Abrir **`https://admin.martilloazul.com`**, iniciar sesión con `contacto@martilloazul.com` y crear tu dashboard en **Insights**.
