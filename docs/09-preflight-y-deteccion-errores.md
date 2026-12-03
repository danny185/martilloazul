# 09 — Preflight y Detección de Errores (Antes de Invertir en Meta Ads)

Antes de encender cualquier campaña paga en Meta Ads, ejecuta el auditor automático para evitar quemar presupuesto por errores silenciosos:

```bash
npm run preflight
```

## 1. Qué valida automáticamente `scripts/preflight-check.mjs`

Para cada producto vinculado a una campaña activa (`status != killed`) en Directus:

1. **Formato y salud del HotLink:**
   - Falla si está vacío.
   - Falla si pegaste por error un enlace del mercado (`app.hotmart.com/market/...`, que exige login al comprador).
   - Confirma que responde sin `404` / `500`.
2. **Estado de Píxel + CAPI:**
   - Falla si `pixel_capi_configured` sigue en `false` en Directus.
3. **Landing en vivo (`https://martilloazul.com/es/l/<campaña>/<producto>/`):**
   - Confirma `HTTP 200 OK`.
   - Confirma presencia de `<meta name="robots" content="noindex, nofollow" />`.
   - Confirma presencia del **Meta Pixel ID** (`1780239706377656`) y del atributo `data-hotmart-cta` (que propaga `?src=` y `&sck=` + dispara `InitiateCheckout`).

## 2. Validación manual obligatoria (1 minuto antes de pautar)

1. Abre tu landing con parámetros de prueba:
   `https://martilloazul.com/es/l/<campaña>/<producto>/?utm_source=fb&utm_campaign=test1&utm_content=ad1`
2. Abre **Meta Events Manager → Probar eventos** (o usa la extensión **Meta Pixel Helper** en Chrome).
3. Haz clic en el botón CTA y confirma:
   - Se disparan **`PageView`** e **`InitiateCheckout`**.
   - La URL final de Hotmart conserva `src=fb` y `sck=test1_ad1`.
