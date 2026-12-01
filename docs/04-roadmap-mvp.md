# 04 — Roadmap MVP y Gestión de Riesgos

## 1. Hitos de Ejecución

### Hito 1: Fundación Técnica (Semana 1)
- [ ] Inicializar proyecto **Astro + Tailwind CSS** en este repositorio.
- [ ] Configurar i18n (`/es/` y `/en/`), sitemap, SEO meta tags y `hreflang`.
- [ ] Implementar sistema centralizado de enlaces `/go/` (`affiliates.json` → `_redirects`).
- [ ] Crear componentes reutilizables: tabla comparativa, tarjeta de producto, veredicto rápido, aviso de afiliados y formulario de newsletter.
- [ ] Conectar repositorio a **Cloudflare Pages** con dominio `martilloazul.com` y correo `contacto@martilloazul.com`.

### Hito 2: Contenido Base y Aprobación de Redes (Semanas 2–3)
- [ ] Publicar páginas legales (`aviso-afiliados`, `privacidad`, `contacto`) en `es` y `en`.
- [ ] Publicar **9 artículos pilar** (3 por cada silo: Software B2B, IA/Automatización, Formación) en `/es/` y localizados en `/en/`.
- [ ] Activar **Cloudflare Web Analytics** + Google Search Console + Bing Webmaster Tools.
- [ ] Enviar solicitudes a **PartnerStack, Impact, Hotmart y programas directos** usando el sitio ya publicado.

### Hito 3: Monetización Activa y Optimización (Semanas 4–8)
- [ ] Reemplazar enlaces temporales por enlaces de afiliado aprobados en `affiliates.json`.
- [ ] Activar captura de Newsletter con secuencia automática de bienvenida (3 correos).
- [ ] Lanzar Fase 2 (reutilización de contenido en YouTube Shorts / X / LinkedIn).
- [ ] Revisión de métricas a 60–90 días: calcular CTR saliente y EPC por silo para decidir qué escalar y si se habilita Fase 3 (Paid Ads).

## 2. Matriz de Riesgos (Red Team)

| Riesgo | Impacto | Mitigación Concreta |
| :--- | :--- | :--- |
| **Rechazo en redes de afiliados** | Alto | No aplicar con dominio vacío; publicar primero 9 guías reales + páginas legales + correo corporativo. |
| **Penalización SEO por contenido IA genérico** | Alto | Enfocarse en comparativas estructuradas, datos verificables (precios, planes, límites reales) y casos de uso concretos. |
| **Enlaces de afiliado rotos o expirados** | Medio | Centralizar todos los enlaces en `/go/` + monitoreo automático semanal vía GitHub Actions. |
| **Fuga de comisiones por idioma/región** | Medio | Mapear `url_es` y `url_en` por separado en el registro de afiliados. |
| **Quemar dinero en Ads sin validación** | Alto | Prohibido lanzar tráfico pago hasta comprobar EPC positivo en tráfico orgánico y revisar reglas de *brand bidding*. |
