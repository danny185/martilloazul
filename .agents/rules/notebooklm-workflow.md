---
trigger: always_on
description: Flujo de trabajo obligatorio con NotebookLM como estratega y auditor externo de Martillo Azul.
---

# Flujo de Trabajo con NotebookLM (Martillo Azul)

En este proyecto nos apoyamos activamente en **NotebookLM** como estratega de negocio, copywriter y auditor externo (CRO, campañas, keywords, creativos faceless y catálogo de Hotmart). **Antigravity** se encarga de la ingeniería, la auditoría técnica (*Red Team*), la verificación en producción y el despliegue.

## División de responsabilidades

- **NotebookLM (Estrategia y Contenido):**
  - Propuestas de canales, ángulos de venta, copies de anuncios, títulos/descripciones SEO (ej. Pinterest/Meta), palabras clave, FAQs y análisis sobre el catálogo de Hotmart.
- **Antigravity (Ingeniería y Red Team):**
  - Código (`Astro 5`, `Tailwind v4`, `Directus`, `Cloudflare Pages`), tracking (`Meta Pixel`, `Pinterest Tag`, `UTM → src/sck`), despliegues y `preflight`.
  - **Auditoría Red Team obligatoria** de toda respuesta de NotebookLM antes de ejecutarla: verificar comisiones netas reales tras fees de Hotmart (`9.9% + $0.50 USD`), políticas de plataformas de anuncios, coherencia con el código real y cero suposiciones optimistas.

## Protocolo operativo

1. **Antes de crear estrategia, copies o creativos desde cero:** Genera primero un **prompt listo para NotebookLM** (siempre **< 3,200 caracteres** por el límite de 3,900 caracteres de su chat) para que NotebookLM produzca la propuesta usando todas las fuentes del proyecto.
2. **Sincronización de contexto vía Google Drive:** Cuando haya avances técnicos o correcciones importantes que NotebookLM deba conocer, documéntalos en un `.md` dentro de `docs/` y súbelo a la carpeta de Google Drive **Martillo Azul** (`1PFjmtrFcZ4PPuo-3hpNNnii6Z0zu03gQ`) convertido a Google Doc:
   ```bash
   gdrive mutate upload "docs/<archivo>.md" --parent 1PFjmtrFcZ4PPuo-3hpNNnii6Z0zu03gQ --mime-type "application/vnd.google-apps.document"
   ```
3. **Nunca automatizar NotebookLM con cookies no oficiales:** No instalar MCPs comunitarios que extraigan cookies de sesión de Google; usar siempre el flujo oficial **NotebookLM ↔ Google Docs (`gdrive`)** o copiar/pegar en el chat.
