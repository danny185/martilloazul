# 01 — Estrategia de Negocio y Monetización

## 1. Objetivo y Modelo de Negocio

- **Objetivo único:** Generar ingresos pasivos escalables revendiendo cursos y software de terceros mediante enlaces de afiliado.
- **Regla de oro:** No creamos cursos propios ni software propio; capturamos tráfico con **alta intención de compra** y lo redirigimos a ofertas con la mejor relación *tasa de conversión × comisión*.

## 2. Silos Temáticos de Alto ROI (Evitando la Dilución)

Para evitar destruir la *topical authority* en SEO mientras validamos qué vertical convierte mejor, `martilloazul.com` operará con **3 silos coherentes** bajo el paraguas *"herramientas y formación para construir carreras y negocios digitales"*:

| Silo | Tipo de Oferta | Estructura de Comisión Típica | Rol en el Portafolio |
| :--- | :--- | :--- | :--- |
| **1. Software B2B / SaaS & Cloud** | Hosting, VPN/seguridad, CRM, email marketing, productividad | 20%–30% recurrente (12 meses o *lifetime*) o \$50–\$150 CPA | Base de ingresos pasivos recurrentes |
| **2. IA y Automatización** | Herramientas de IA, plataformas no-code/low-code, automatización | 20%–30% recurrente | Alto crecimiento y fuerte demanda actual |
| **3. Formación Tech y Negocios** | Cursos, certificaciones cloud/data, bootcamps, plataformas | 15%–50% pago único (high-ticket) | Flujo de caja rápido por venta |

> **Regla de filtrado:** A los 90 días de tráfico medible, se audita el **EPC (Earnings Per Click)** por silo. Se duplica contenido en los ganadores y se congela el silo con menor retorno.

## 3. Redes y Programas de Afiliados Objetivo

### Software / SaaS (Recurrente y High-CPA)
- **PartnerStack:** Estándar de la industria para SaaS B2B (herramientas de productividad, automatización, marketing).
- **Impact.com:** Grandes marcas tech, hosting, VPN, software creativo y educativo.
- **Programas directos:** Proveedores de hosting/cloud, herramientas de IA y SaaS consolidados.

### Cursos y Formación
- **Coursera / edX (vía Impact):** Fuerte reconocimiento en `/en/` y `/es/`.
- **Hotmart:** Fuerte en mercado hispano (`/es/`) con comisiones altas (30%–60%), filtrando estrictamente por reputación/temperatura para no dañar la marca.
- **Udemy / Platzi / Domestika / Bootcamps:** Complemento de volumen y *cross-sell*.

## 4. Táctica de Aprobación (Riesgo Red Team)

**Riesgo:** PartnerStack, Impact y programas SaaS premium rechazan automáticamente dominios vacíos o sin contenido real.

**Mitigación obligatoria:**
1. Desplegar `martilloazul.com` con diseño profesional, páginas legales (Aviso de Afiliados, Privacidad, Contacto) y **mínimo 8–10 guías/comparativas publicadas**.
2. Configurar correo corporativo (`contacto@martilloazul.com` vía Cloudflare Email Routing, gratuito).
3. Aplicar primero a redes de entrada accesible y luego a PartnerStack/Impact mostrando el sitio en producción.

## 5. Estrategia Bilingüe (`/es/` + `/en/`) sin Fuga de Comisiones

- Cada producto/curso en el catálogo debe definir **enlaces de afiliado por idioma/región** (`url_es`, `url_en`).
- Si un curso solo existe en español, no se traduce al inglés (o se mapea a un equivalente en inglés en `/en/`).
- Las traducciones al inglés deben **localizarse** (precios en USD, terminología del mercado US/UK, etiquetas `hreflang` correctas), no traducirse literalmente.

## 6. KPIs Clave

- **CTR Saliente (Outbound Click-Through Rate):** % de visitantes que hacen clic en un enlace `/go/*`. Meta inicial: > 8% en comparativas.
- **EPC (Earnings Per Click):** Ingresos totales / clics salientes. Métrica reina para decidir qué escalar.
- **Tasa de suscripción a Newsletter:** % de visitantes que dejan su email. Meta inicial: 2%–4%.
