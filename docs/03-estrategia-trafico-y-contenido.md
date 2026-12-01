# 03 — Estrategia de Tráfico y Contenido

## 1. Despliegue por Fases (Anti-Dispersión)

Lanzar SEO, Newsletter, Redes/Video y Paid Ads al mismo tiempo desde el día 1 diluye el esfuerzo y quema presupuesto. La ejecución se divide en **3 fases secuenciales**:

### Fase 1: Base de Conversión + SEO Comercial + Captura de Email
- **Foco:** Publicar páginas de **alta intención comercial** (usuarios ya listos para comprar).
- **Formatos prioritarios:**
  1. **Comparativas directas (`X vs Y`):** Ej. *"Make vs Zapier vs n8n: cuál elegir en 2026"*.
  2. **Listas curadas por caso de uso (`Mejores X para Y`):** Ej. *"Mejores plataformas de cursos de IA para desarrolladores"*.
  3. **Reseñas honestas (`Opiniones de X`):** Incluyendo pros, contras reales, precios y alternativas (siempre con CTA a alternativa si X no encaja).
- **Captura de email:** Lead magnet simple por silo (ej. *"Checklist/Stack de herramientas gratuitas y de pago"*) para monetizar el tráfico que no compra en la primera visita.

### Fase 2: Distribución Orgánica (Redes y Video Corto)
- **Foco:** Reutilizar cada guía/comparativa publicada en `martilloazul.com` en piezas cortas para **YouTube Shorts, TikTok, X y LinkedIn**.
- **Mecánica:** El video/post resuelve una duda puntual en 45–60 segundos y envía a la comparativa completa en `martilloazul.com` (nunca enviar tráfico frío directo a un enlace de afiliado sin contexto).

### Fase 3: Escala con Tráfico Pago (Google / Meta Ads)
- **Compuerta de entrada (Red Team):** **Prohibido activar Ads** hasta tener:
  1. Tracking de clics salientes y conversiones verificado.
  2. Al menos 2–3 páginas con conversión orgánica comprobada y **EPC conocido**.
  3. Verificación de que el programa de afiliados permite pujar en Ads (muchos prohíben *brand bidding* sobre su nombre).

## 2. Anatomía de una Página de Alta Conversión

Cada artículo comercial en Astro debe seguir una estructura estandarizada (componentes reutilizables):
1. **Aviso de afiliados** (discreto, arriba).
2. **Veredicto rápido (Above the Fold):** Tabla resumen con el ganador general, mejor relación calidad-precio y mejor opción gratuita + botones CTA claros.
3. **Criterios de evaluación:** Transparencia sobre qué se evaluó (precio, curva de aprendizaje, soporte, integraciones).
4. **Análisis profundo por opción:** Pros, contras reales, para quién SÍ es y para quién NO es.
5. **Preguntas frecuentes (FAQ con Schema JSON-LD):** Captura búsquedas *long-tail* y fragmentos destacados.
6. **Bloque de captura de Newsletter** al final.

## 3. Flujo Editorial Bilingüe (`es` → `en`)

1. Investigar palabras clave comerciales y programas disponibles en ambos idiomas.
2. Redactar y validar la pieza maestra en español (`/es/`).
3. Traducir y **localizar** a inglés (`/en/`): adaptar precios a USD, reemplazar referencias locales y asignar slugs `/go/*-en`.
4. Revisar que `hreflang` apunte recíprocamente entre ambas versiones.
