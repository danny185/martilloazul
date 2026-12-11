# Guía de Estilo Visual — `ilustrado-2d` (Martillo Azul)

**Estado:** Activa (Orgánico y Videos Cortos)  
**Última actualización:** 10 de diciembre de 2026

---

## 1. Alcance y Límites (Compliance)
- **Dónde SÍ aplica:** Videos cortos (`9:16` YouTube Shorts, Instagram Reels, Facebook Reels, TikTok, Pinterest Video Pins) y publicaciones orgánicas educativas.
- **Dónde NO aplica:**
  - Portal web `martilloazul.com` (mantiene su diseño editorial Stripe-like `0 KB JS`).
  - Anuncios pagados de **Pinterest Ads Q5** (mantienen estrictamente `facelessOnly: true`, sin rostros reales ni ilustrados).
- **Prohibiciones permanentes:** Cero logos de terceros (Hotmart, marcas ajenas), cero texto incrustado en las ilustraciones (el texto y subtítulos los renderiza `reel-forge`), cero promesas de ingresos garantizados o falsa escasez.

---

## 2. Identidad Visual (`ilustrado-2d`)
- **Estilo:** Ilustración editorial 2D moderna (referencia: *Kurzgesagt* / *Headspace*): formas geométricas limpias, colores planos con sombreado suave, líneas mínimas, alta legibilidad en pantalla móvil.
- **Protagonistas:**
  - **Personajes humanos ilustrados:** Personas estilizadas con proporciones simples y expresiones claras en escenas cotidianas de taller, estudio o trabajo digital.
  - **Nota sobre mascota:** No generar la mascota dentro de las imágenes IA (evita inconsistencias entre escenas). El branding lo lleva el badge oficial de **Martillo Azul** en `reel-forge` (y en el futuro un SVG/PNG fijo superpuesto por código).
- **Paleta oficial:**
  - Fondo cálido: `#FAF7F2` (crema suave) / Superficie `#F1EBE1`
  - Tinta / texto: `#0A2540` (azul marino profundo)
  - Acento principal (marca y mascota): `#1D4ED8` (azul Martillo Azul)
  - Acento secundario (positivo / solución): `#059669` (verde esmeralda)
  - Alerta / error (solo cuando aplica): `#D97706` / `#DC2626`

---

## 3. Producción en `reel-forge`
- **Tema en `brand.json`:** `"theme": "ilustrado-2d"`
- **Formato de assets:** Imágenes ilustradas verticales (`9:16` / `2:3`) generadas por escena + `kenBurns: true` en modo `background` (`overlayOpacity: 0.42–0.48`) o `card`.
- **Ventaja operativa:** Máxima consistencia de estilo y de la mascota entre escenas, archivos finales `< 15 MB` (compatibles con Cloudflare Pages `25 MB` e Instagram Reels sin timeouts) y cero consumo innecesario de créditos de video.

---

## 4. Plantilla de Prompt Base (Reutilizable)
> `Vertical 9:16 modern flat 2D editorial vector illustration in the style of Kurzgesagt and Headspace, clean geometric shapes, soft flat shading, warm cream background (#FAF7F2), deep navy (#0A2540), cobalt blue (#1D4ED8), and emerald green (#059669) accent palette. [DESCRIPCIÓN DE LA ESCENA CON PERSONAJE HUMANO ILUSTRADO]. Next to them, a small friendly minimalist cobalt-blue hammer mascot (#1D4ED8) [ACCIÓN DE LA MASCOTA]. Generous clean composition with breathing room at the top and bottom for mobile overlays. Strictly NO text, NO letters, NO numbers, NO watermarks, NO third-party logos.`
