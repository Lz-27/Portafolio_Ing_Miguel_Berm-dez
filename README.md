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
    sections/
      Hero.tsx                 # Portada «Portafolio» a ancho completo con parallax leve
      About.tsx                # «Hola!»: retrato enmarcado, narrativa y ficha clave
      Resume.tsx               # CV a dos columnas con impresión/descarga
      EditorialIndex.tsx       # Índice 01 / 02 / 03 con preview flotante al hover
      ChapterDivider.tsx       # Banda negra 01 / 02 / 03 con contador y flecha
    ui/
      CurvedArrow.tsx          # Flecha curva de marca (animada con Framer Motion)
      ReadingProgress.tsx      # Barra de progreso de lectura de 2px
      SoftwareGrid.tsx         # Retícula filtrable de software (Todos / CAD & 3D / Gráfico)
  data/
    portfolioData.ts           # Única fuente de verdad (contenido, CV, obras, assets)
  hooks/
    useActiveTheme.ts          # Tema light/dark según la sección bajo el header
  types/
    portfolio.ts               # Interfaces estrictas del modelo de datos
  App.tsx                      # Shell editorial (secciones narrativas Fase 3; capítulos y contacto provisionales)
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
- `disciplines`: las tres disciplinas (`01`, `02`, `03`) con su ancla, imagen y proporción de vista previa (`previewAspect`).
- `projects`: catálogo de obras. Para añadir una obra basta con incorporar un objeto al array; los contadores se calculan con `getDisciplineProjectCount` / `formatPieceCount`.

## Assets

Las láminas originales aportadas por el autor están en `src/assets/images/fuente/` y se usaron para transcribir el contenido y recortar las imágenes individuales de cada obra.

> **Nota:** los recortes derivan de láminas de 800×450 px. Son funcionales para desarrollo, pero antes de publicar deben sustituirse por los archivos finales en alta resolución (mismos nombres de archivo para no tocar los imports).

Los 8 iconos de `src/assets/logos/` son SVGs monocromáticos provisionales (`viewBox="0 0 48 48"`, `currentColor`) pensados para usarse como máscara CSS o SVG en línea, y pueden sustituirse por los logotipos oficiales.

## Pendientes antes de publicar

Los puntos abiertos están marcados con `TODO(confirmar)` en `src/data/portfolioData.ts` y detallados en el registro de ejecución del plan:

- Ortografía de colaboradoras («Clara Rodrigo Penis», «Laura Dalmau»).
- Año y software de cada obra; LinkedIn y Behance.
- CV en PDF (`public/cv-miguel-bermudez.pdf` → `cvPdfUrl`).
- Assets finales en alta resolución y metadatos `og:url` / `og:image`.
