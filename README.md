# Portafolio — Miguel José Bermúdez Vendoiro

Portafolio web interactivo de **Miguel José Bermúdez Vendoiro**, Ingeniero en Diseño Industrial y Desarrollo del Producto (Universidad de Sevilla).

Dirección estética: **Swiss Design / Brutalismo Minimalista Editorial**. Marco monocromático (`#FFFFFF` / `#000000`), líneas de `1px`, bordes rectos y amplio espacio negativo. El color pertenece exclusivamente a la obra.

El plan de trabajo completo vive en [`PLAN_DE_DESARROLLO.md`](./PLAN_DE_DESARROLLO.md).

## Stack

- **React 19** + **Vite 8** + **TypeScript 7** (estricto)
- **Tailwind CSS 4** (`@tailwindcss/vite`) + tokens CSS propios
- **Framer Motion** y **Lucide React**
- **pnpm** como gestor de paquetes
- **oxlint** para análisis estático

## Scripts

```bash
pnpm install        # instalar dependencias
pnpm dev            # servidor de desarrollo
pnpm typecheck      # tsc -b (proyectos app + node)
pnpm lint           # oxlint
pnpm build          # tsc -b && vite build
pnpm preview        # previsualizar el build
```

## Estructura

```text
public/
  favicon.svg                  # Monograma MBV.
src/
  assets/
    images/
      fuente/                  # 21 láminas originales (referencia, no se importan)
      perfil/                  # Retrato
      3d/ producto/ grafico/   # Recortes de obras en uso
    logos/                     # 8 SVGs monocromáticos de software (currentColor)
  components/
    layout/
      Navbar.tsx               # Header fijo con inversión claro/oscuro
      IndexOverlay.tsx         # Índice fullscreen accesible por teclado
      Footer.tsx               # Cierre negro «¿Hablamos?» con copia de email y toast
    sections/
      Hero.tsx                 # Portada «Portafolio» a ancho completo con parallax leve
      About.tsx                # «Hola!»: retrato enmarcado, narrativa y ficha clave
      Resume.tsx               # CV a dos columnas con impresión/descarga
      EditorialIndex.tsx       # Índice 01 / 02 / 03 con preview flotante al hover
      ChapterDivider.tsx       # Banda negra 01 / 02 / 03 con contador y flecha
      Works3D.tsx              # 01 — Modelado y Renderizado 3D (retícula asimétrica 7/4)
      ProductShowcase.tsx      # 02 — Diseño de Producto (showcase BMO, proceso y ranuras futuras)
      GraphicGallery.tsx       # 03 — Diseño Gráfico (retícula 1/2/3 de carteles sin recortes)
    ui/
      CurvedArrow.tsx          # Flecha curva de marca (animada con Framer Motion)
      ReadingProgress.tsx      # Barra de progreso de lectura de 2px
      SoftwareGrid.tsx         # Retícula filtrable de software (Todos / CAD & 3D / Gráfico)
      DisciplineFilter.tsx     # Barra sticky de filtrado rápido (Todas / 01 3D / 02 Producto / 03 Gráfico)
      WorkCard.tsx             # Tarjeta de obra reutilizable (marcos nativo y cartel 3/4)
      ProjectModal.tsx         # Caso de estudio y lightbox con galería, teclado y zoom
  data/
    portfolioData.ts           # Única fuente de verdad (contenido, CV, obras, assets)
  hooks/
    useActiveTheme.ts          # Tema light/dark según la sección bajo el header
  types/
    portfolio.ts               # Interfaces estrictas del modelo de datos
  App.tsx                      # Shell editorial (navegación, secciones narrativas, catálogo con visor y footer)
  index.css                    # Tailwind, tokens, base, print y reduced-motion
  main.tsx
  vite-env.d.ts
index.html                     # lang="es", SEO/OG y tipografías (Archivo + Inter)
```

## Editar contenido

Todo el contenido editorial está en `src/data/portfolioData.ts`:

- `siteConfig`: marca, titulación, contacto, SEO, navegación y microcopy de interfaz (`ui`). Los rótulos de sección se leen con `getNavLabel(href)`.
- `aboutContent`: texto íntegro de «Hola!», retrato y datos clave.
- `resume`: títulos editoriales (`headings`), educación, experiencia, softwares y filtros, idiomas, cursos y habilidades.
- `disciplines`: las tres disciplinas (`01`, `02`, `03`) con su ancla, etiqueta corta de filtro (`filterLabel`), imagen y proporción de vista previa (`previewAspect`).
- `projects`: catálogo de obras. Para añadir una obra basta con incorporar un objeto al array; los contadores se calculan con `getDisciplineProjectCount` / `formatPieceCount`. Cada obra declara su `gallery` (con `aspectRatio` y `kind`), sus `futureSlots` opcionales y su `disciplineId`; el visor omite los campos vacíos y nunca muestra `reviewNote`.
- `productShowcase`: textos del showcase de producto (`featuredProjectId`, titulares de la galería de proceso, ranuras futuras y próximos proyectos). Las ranuras se ocultan solas si `futureSlots` está vacío.
- `footerContent`: textos del cierre de contacto (eyebrow, «¿Hablamos?», descripción, rótulos y crédito). El email, teléfono, ubicación y redes salen de `siteConfig.contact`; los enlaces nulos se omiten.

## Catálogo de obras

- **Filtros:** barra `DisciplineFilter` anclada bajo el header (`#catalogo`) que aísla una disciplina o restaura `Todas`; sincroniza el hash y aterriza en el capítulo a 112px. `IndexOverlay` y `hashchange` restauran el catálogo completo si el destino estaba filtrado.
- **Visor:** cualquier tarjeta, miniatura o CTA abre `ProjectModal` con la galería completa (flechas, miniaturas y teclado en bucle, `ESC`/backdrop para cerrar y zoom limpio). Accesible por teclado con trampa de foco y retorno al disparador.
- **Sin recortes:** las obras 3D y de producto usan la proporción nativa de su portada; los carteles viven en marcos `aspect-[3/4]` con `object-contain` (`WorkCard frame="poster"`).

## Contacto (footer)

- **Cierre:** `Footer` ocupa `#contacto` con fondo negro y `data-theme="dark"` (invierte el header y la barra de progreso), titular monumental «¿Hablamos?», email `mailto:` y botón «Copiar email».
- **Copia fiable:** usa `navigator.clipboard.writeText` y, si no está disponible o falla, un `<textarea>` temporal con `document.execCommand('copy')`; siempre devuelve el foco al botón.
- **Toast:** notificación monocromática propia en una región `role="status"` `aria-live="polite"` que se autoculta a los 3,2 s y respeta `prefers-reduced-motion`.
- **Redes y ficha:** ubicación, teléfono (`tel:`) y redes externas con `rel="noopener noreferrer"`; LinkedIn y Behance se ocultan mientras sean `null`. El footer se oculta al imprimir.

## Calidad, accesibilidad y rendimiento

- **Accesibilidad:** axe-core 4.10.2 sin violaciones en la página principal (1440 y 390 px), `IndexOverlay`, `ProjectModal` y su zoom. Único `h1`, jerarquía de landmarks (`header`, `nav`, `main`, `footer`), `:focus-visible` monocromático global (`outline: 2px solid currentColor`, offset 4 px), `MotionConfig reducedMotion="user"` y áreas táctiles ≥ 24×24 px (el skip link solo mide 1×1 mientras está oculto).
- **Contraste:** 219 textos visibles auditados, 0 fallos AA/AAA y mínimo 7,81:1; los textos muted usan `#525252` sobre blanco y `#A3A3A3` sobre negro.
- **Imágenes:** todas usan `loading="lazy"` y `decoding="async"`, con `alt` descriptivo en obras y retrato (decorativas con `alt=""` + `aria-hidden="true"`). Cada marco reserva su proporción (`width`/`height` o `aspect-ratio`) y el escenario del visor usa un marco de proporción conocida.
- **CLS:** 0 en carga + scroll en 375×812, 768×1024, 1280×720, 1440×900 y 1920×1080, y 0 al abrir el visor BMO en frío con red lenta y caché desactivada.
- **Flujo verificado (CDP/Chromium headless):** anclas a 64 px, inversión del `Navbar`, `IndexOverlay` con `ESC` y retorno de foco, filtros de software, `ProjectModal` con flechas/zoom/`ESC`, copia de email con toast y `@media print` (header, footer y filtros ocultos; CV visible). Sin overflow horizontal ni errores de consola.
- **Dirección de arte:** sin `border-radius`, `box-shadow`, degradados ni colores fuera de la escala de grises en la interfaz; el color queda en las imágenes de las obras y en el logo BMO.

## Assets

Las láminas originales aportadas por el autor están en `src/assets/images/fuente/` y se usaron para transcribir el contenido y recortar las imágenes individuales de cada obra.

> **Nota:** los recortes derivan de láminas de 800×450 px. Son funcionales para desarrollo, pero antes de publicar deben sustituirse por los archivos finales en alta resolución (mismos nombres de archivo para no tocar los imports).

- **Recomendación de entrega:** renders en WebP o AVIF con ancho máximo de 1800–2400 px para el lightbox; carteles verticales sin compresión agresiva para no degradar el texto fino. Los fondos transparentes (logo BMO) pueden mantenerse en PNG/WebP con alfa.

Los 8 iconos de `src/assets/logos/` son SVGs monocromáticos provisionales (`viewBox="0 0 48 48"`, `currentColor`) pensados para usarse como máscara CSS o SVG en línea, y pueden sustituirse por los logotipos oficiales.

## Despliegue

El sitio es una SPA estática sin router de rutas: toda la navegación usa anclas (`#inicio`, `#cv`, `#diseno-producto`…) e `IndexOverlay`, por lo que **no necesita rewrites ni redirecciones SPA**. El build de producción se genera en `dist/`:

```bash
pnpm install
pnpm build       # tsc -b && vite build → dist/
pnpm preview     # comprobar el build en local (http://localhost:4173)
```

Configuración equivalente en cualquier hosting estático (Node 20+):

| Plataforma | Build command | Output directory | Notas |
| :--- | :--- | :--- | :--- |
| **Vercel** | `pnpm build` | `dist` | Framework preset «Vite»; sin rewrites |
| **Netlify** | `pnpm build` | `dist` | Publish directory `dist`; sin `_redirects` |
| **Cloudflare Pages** | `pnpm build` | `dist` | Build output directory `dist` |
| **GitHub Pages / otro** | `pnpm build` | `dist` | Servir `dist/` en la raíz del dominio (o ajustar `base` en `vite.config.ts` si se publica en subruta) |

El despliegue real queda pendiente de las credenciales del autor; no hay CLI de hosting instalado en este entorno ni archivos de configuración específicos de plataforma.

## Pendientes antes de publicar

Los puntos abiertos están marcados con `TODO(confirmar)` en `src/data/portfolioData.ts` y detallados en el registro de ejecución del plan:

- Ortografía de colaboradoras («Clara Rodrigo Penis», «Laura Dalmau»).
- Año y software de cada obra; LinkedIn y Behance (si se añaden, aparecerán solos en el footer).
- CV en PDF (`public/cv-miguel-bermudez.pdf` → `cvPdfUrl`).
- Assets finales en alta resolución (WebP/AVIF, ver recomendaciones arriba) y metadatos `og:url` / `og:image`.
- Despliegue en el hosting elegido con las credenciales del autor (ver «Despliegue»).

## Estado

- **Fases 0–6 completadas** en la rama `ai-changes` (pendiente de revisión y fusión en `main`).
- **Fase 6 cerrada:** dirección de arte, rendimiento multimedia, accesibilidad WCAG AA+/AAA, verificación técnica, QA de flujo en 5 viewports, print y documentación de despliegue.
- **Pendientes externos:** sustitución de assets por los originales en alta resolución, confirmación de los `TODO(confirmar)` y despliegue desde `dist/`.
