# Feedback Técnico y Correcciones — Estrategia de Canales Pagados Q1 (Martillo Azul)

**Fecha:** 2026-12-03  
**Propósito:** Actualizar el contexto de NotebookLM con la auditoría técnica (*Red Team*) aplicada a la propuesta de canales pagados (\$250 USD), reflejando el estado real del código en `martilloazul.com`, las matemáticas netas reales de Hotmart y las reglas estrictas de cumplimiento.

---

## 1. Estado Real del Proyecto (Fuente de Verdad)

- **Dominio y stack:** `https://martilloazul.com` (Astro 5 SSG + Tailwind CSS v4 + Cloudflare Pages, **0 KB JS** en UI pública, costo fijo \$0).
- **Rediseño visual:** Implementado en commit `ca6e8cd`, pero **pausado indefinidamente** por decisión del dueño. No proponer cambios visuales ni de diseño en esta fase; el foco exclusivo es **adquisición pagada y conversión**.
- **Landings activas Q1 (`campana-crashing-martillo-azul-q1`):**
  1. `https://martilloazul.com/es/l/campana-crashing-martillo-azul-q1/inmersion-claude-code-expert/` (\$27.00 USD)
  2. `https://martilloazul.com/es/l/campana-crashing-martillo-azul-q1/ia-conferencia/` (\$19.99 USD)
  3. `https://martilloazul.com/es/l/campana-crashing-martillo-azul-q1/velas-artesanales-para-emprender/` (objetivo \$30.00 USD; ver bloqueo en sección 6)
- **Tracking implementado hoy en `src/layouts/LandingLayout.astro`:**
  - **Meta Pixel (`1780239706377656`) + CAPI en Hotmart:** Activo (`PageView` al cargar + `InitiateCheckout` al hacer clic en `a[data-hotmart-cta]`).
  - **Propagación UTM → Hotmart:** Ya implementada en cliente. Convierte `utm_source` → `src` y `utm_campaign` + `utm_content` → `sck` en todos los botones hacia Hotmart.
  - **Pinterest Tag (`pintrk`):** **NO está implementado todavía** en `LandingLayout.astro` ni configurado en Hotmart. Se verificó que Hotmart sí soporta Pinterest Tag de forma nativa (*Herramientas → Píxel de seguimiento → Pinterest*) y que Pinterest Ads sí opera en México, Colombia, Chile y España.

---

## 2. Qué se Aprobó de la Propuesta Anterior

1. **Descarte de canales inviables para \$250 USD faceless:** LinkedIn Ads, Native (Taboola/Outbrain), TikTok Ads (por incompatibilidad con faceless estricto), Reddit Ads y Quora Ads quedan descartados para Q1.
2. **Separación estratégica Portal SaaS vs. Hotmart Q1:** Google Search y Microsoft/Bing Ads se reservan exclusivamente para guías SaaS con payouts >= \$50 USD CPA o recurrentes (Hostinger, Cloudways, Make, Cursor, NordVPN).
3. **Uso obligatorio de landings propias (`/es/l/...`)** con footer legal (Privacidad, Términos, Aviso de Afiliados y descargo de Meta).

---

## 3. Correcciones Críticas (Errores a Corregir en Futuros Planes)

### A. Error matemático en Unit Economics (*Velas artesanales*)
En la propuesta anterior se calculó `80%` bruto sobre `\$30.00` (= `\$24.00`), omitiendo la tarifa de plataforma de Hotmart (`9.9% + \$0.50 USD` = `\$3.47`).

| Producto | Precio | Tarifa Hotmart est. | Comisión Neta Real | CPA Break-Even (1x) | CPA Objetivo (2x) | CPC Máx. Frío (CR 1.5%–2.5%) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Inmersión Claude Code Expert** | \$27.00 | ~\$3.17 | **\$19.06** | \$19.06 | **\$9.53** | \$0.14 – \$0.24 |
| **IA Conferencia** | \$19.99 | ~\$2.48 | **\$14.01** | \$14.01 | **\$7.00** | \$0.10 – \$0.17 |
| **Velas artesanales para emprender** | \$30.00 | ~\$3.47 | **\$21.22** *(no \$24.00)* | \$21.22 | **\$10.61** | \$0.16 – \$0.27 |

*Regla permanente:* Todo cálculo futuro de comisión en Hotmart debe descontar `9.9% + \$0.50 USD` antes de aplicar el porcentaje de afiliado.

### B. Errores de Media Buying y Estructura de Campañas
1. **No fragmentar \$250 USD en 3 campañas simultáneas:** Dividir en \$100 + \$75 + \$75 simultáneos impide alcanzar volumen estadístico de aprendizaje. El plan corregido opera en **2 olas**:
   - **Ola 1 (\$175 USD):** Máximo 2 productos activos (*Claude Code* \$100 + *Velas* \$75).
   - **Reserva (\$75 USD):** Para escalar el ganador o activar *IA Conferencia* solo si uno de los dos muere por Stop Loss.
2. **No mezclar España con LATAM en el mismo adset (Pinterest):** España tiene CPM/CPC 2x–3x más altos que MX/CO/CL y distorsiona la subasta con presupuestos de \$7.50/día. Para pruebas de \$75–\$100 USD, segmentar **solo LATAM (México, Colombia, Chile)**.
3. **Nunca enviar anuncios de Pinterest directo al HotLink de Hotmart:** En el YAML anterior `campana_1_velas` usaba `hotlink_destino` en vez de `url_landing`. Todo tráfico pagado debe aterrizar en nuestra landing propia (`/es/l/...`) con parámetros dinámicos (`?utm_source=pinterest&utm_campaign={campaignid}&utm_content={adid}`), para evitar rechazos por redirección de afiliado y disparar nuestro tag.
4. **No optimizar a "clics salientes" en Pinterest:** Optimizar a tráfico/clics atrae guardados sin intención de compra. Si se activa Pinterest Ads, la campaña debe optimizarse a **Conversiones** (con Pinterest Tag en landing + Hotmart) y contemplar una ventana de atribución más larga (conversión diferida de 3–7 días) antes de aplicar el corte definitivo.

### C. Contradicciones de Políticas en los Creativos Propuestos
Los creativos sugeridos contenían elementos que violan políticas de Meta Ads o generan riesgo alto de reembolso y **deben eliminarse**:
- **Prohibido en Meta Ads:** *"duplican tu rendimiento diario"* (promesa no demostrable) y *"antes del cierre de cupos"* (falsa escasez).
- **Prohibido por marca de terceros:** Usar el **logo oficial de Hotmart** como badge gráfico dentro del creativo del anuncio (riesgo de rechazo por *Third-Party Infringement*).
- **Prohibido por atribución falsa:** Llamar al curso *"Método Martillo Azul"* (Slide 2 de *Claude Code*). Somos afiliados, no productores; atribuirnos la autoría del curso genera fricción al entrar al área de alumnos y dispara solicitudes de reembolso dentro de los 7 días de garantía.

---

## 4. Decisiones y Bloqueos Pendientes (Antes de Gastar \$1)

1. **Decisión de arquitectura de lanzamiento (Ola 1):**
   - **Opción A:** Meta Ads (*Claude Code*, \$100) + Pinterest Ads (*Velas*, \$75), manteniendo \$75 en reserva. Requiere crear cuenta Pinterest Business, verificar dominio `martilloazul.com`, instalar `PUBLIC_PINTEREST_TAG_ID` en `LandingLayout.astro` y configurar Pinterest Tag en Hotmart.
   - **Opción B:** Concentrar los \$250 USD inicialmente 100% en Meta Ads (*Claude Code* + *Velas*, sin abrir segunda plataforma) aprovechando que Pixel + CAPI ya están operativos.
2. **Bloqueo manual obligatorio en *Velas artesanales*:** En Directus (`/admin/products/`), el producto sigue apuntando al HotLink base de **\$100 USD** (`C108778684O`). Antes de activar cualquier anuncio que mencione **\$30 USD**, se debe sustituir por el HotLink del checkout alternativo autorizado por el productor, reconstruir (`npm run build`) y desplegar en Cloudflare Pages.

---

## 5. Instrucciones para Próximas Auditorías de NotebookLM

- **Límite de contexto:** Mantener los entregables concisos, accionables y sin repetir teoría genérica ya documentada.
- **Cero precios o descuentos inventados:** Solo usar descuentos reales respaldados por un checkout alternativo activo en Hotmart (actualmente solo *Velas* tiene oferta \$100 → \$30; *Claude Code* \$27 e *IA Conferencia* \$19.99 son precios regulares sin tachado).
- **Compliance estricto en todo copy:** Cero promesas absolutas de ingresos/rendimiento, cero falsa urgencia, cero logos de terceros en artes, y transparencia total de rol como afiliado/recomendador.
- **Alineación con el código real:** No generar snippets genéricos de tracking sin confirmar primero qué existe en `src/layouts/LandingLayout.astro`.
