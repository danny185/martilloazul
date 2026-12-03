# Martillo Azul (`martilloazul.com`)

> **"Construye tu futuro"** — Plataforma bilingüe (`es` / `en`) de recomendaciones, comparativas y guías prácticas de software y formación digital orientada a generar ingresos pasivos mediante marketing de afiliados de alto ROI.

## Índice de Documentación

1. [01 — Estrategia de Negocio y Monetización](./docs/01-estrategia-negocio.md)
   - Posicionamiento, silos temáticos de alto margen, selección de redes de afiliados, estrategia de aprobación y KPIs.
2. [02 — Arquitectura Técnica Open Source](./docs/02-arquitectura-tecnica.md)
   - Stack Astro + Cloudflare Pages, i18n (`/es/` y `/en/`), gestión centralizada de enlaces `/go/`, analítica y cumplimiento legal.
3. [03 — Estrategia de Tráfico y Contenido](./docs/03-estrategia-trafico-y-contenido.md)
   - Despliegue por fases (SEO comercial → Newsletter → Redes/Video → Paid Ads) y formatos de alta conversión.
4. [04 — Roadmap MVP y Gestión de Riesgos](./docs/04-roadmap-mvp.md)
   - Plan paso a paso desde dominio vacío hasta primeras comisiones, con controles Red Team.
5. [05 — Lista de Afiliados y Links de Registro](./docs/05-registro-afiliados.md)
   - Enlaces directos de alta por red (PartnerStack, Impact, Directos) y checklist de los 19 programas.
6. [ADR-001 — Almacenamiento de Enlaces y Migración a Cloudflare D1](./docs/adr/001-affiliate-link-storage-and-telemetry.md)
   - Decisión arquitectónica, umbrales de migración y esquema SQL empresarial (`affiliate_programs` + `click_events`).
7. [06 — Calendario de Contenido: Semana 1](./docs/06-calendario-semana-1.md)
   - 5 posts de LinkedIn (Lunes a Viernes) listos para publicar rotando los 3 silos.
8. [07 — Hub de Operaciones Open Source (Directus)](./docs/07-arquitectura-hub-directus.md)
   - Arquitectura `Directus + PostgreSQL gratis + Cloudflare Tunnel` en `e2-micro` (`infra/directus/`).
9. [09 — Preflight y Detección de Errores](./docs/09-preflight-y-deteccion-errores.md)
   - Auditoría automática (`npm run preflight`) de HotLinks, Píxel+CAPI y landings en vivo antes de lanzar Meta Ads.

## Principios Rectores

- **Cero reinvención de la rueda:** Usar exclusivamente herramientas open source y estándares probados de la industria.
- **Costo fijo mínimo:** Infraestructura estática (\$0 en hosting inicial) y mantenimiento cercano a cero.
- **Decisiones basadas en datos:** Medir clics salientes y EPC (*Earnings Per Click*) por silo antes de invertir en escalar.
