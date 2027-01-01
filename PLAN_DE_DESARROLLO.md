# Plan de Desarrollo — Portafolio Web Interactivo
**Miguel José Bermúdez Vendoiro** · *Ingeniero en Diseño Industrial y Desarrollo del Producto* (Universidad de Sevilla)

> **Dirección estética:** Swiss Design / Brutalismo Minimalista Editorial (nivel Awwwards). Marco estrictamente monocromático (`#FFFFFF` / `#000000`), líneas estructurales de `1px`, bordes rectos (`0px`) y amplio espacio negativo. **El color pertenece exclusivamente a la obra.**

---

## 1. Diagnóstico del Repositorio Actual

Al inspeccionar el workspace (`Portafolio_Ing_Miguel_Bermúdez/`), se detectó la siguiente base técnica en la subcarpeta [`Portafolio-Ing-Migue-_Bermúdez/`](./Portafolio-Ing-Migue-_Bermúdez/):

| Aspecto | Estado Actual | Estado Objetivo |
| :--- | :--- | :--- |
| **Gestor de paquetes** | `pnpm` (`pnpm-lock.yaml`) | `pnpm` |
| **Runtime / UI** | React `^19.3.1` + React DOM `^19.3.1` | React 19 (compatible con React 18+ y Framer Motion) |
| **Bundler** | Vite `^8.4.5` + `@vitejs/plugin-react` `^6.3.1` | Vite 8 con configuración TypeScript (`vite.config.ts`) |
| **Lenguaje** | JavaScript (`.jsx` / `.js`) | **TypeScript** estricto (`.tsx` / `.ts`) |
| **Estilos** | CSS vanilla (`src/index.css`, `src/App.css`) | **Tailwind CSS** + tokens CSS propios (`@theme` / `:root`) |
| **Animaciones / Iconos** | No instalados | **Framer Motion** + **Lucide React** (solo utilitarios) |
| **Linter** | `oxlint ^1.98.0` | `oxlint` + `tsc --noEmit` |
| **HTML base** | `<html lang="en">`, título con errata de scaffold | `<html lang="es">`, meta SEO/OG y título editorial |
| **Assets reales** | Plantilla Vite (`hero.png`, `react.svg`, `vite.svg`) | Retrato, renders 3D, BMO, 3 carteles + 8 SVGs de software |

### Notas y Discrepancias Detectadas a Resolver Antes de Desplegar
1. **Nombre de carpeta del proyecto Vite:** La subcarpeta actual se llama `Portafolio-Ing-Migue-_Bermúdez` (errata `"Migue-"` y guión bajo). Decidir en Fase 0 si se mantiene o se normaliza / mueve a la raíz del repositorio antes de configurar el despliegue.
2. **Conteo de obras en el catálogo:** El brief menciona *"5 Obras"*, pero enumera **6 obras reales**:
   1. *Composición de la imagen* (3D)
   2. *Entorno arquitectónico* (3D)
   3. *BMO — Sacapuntas eléctrico* (Producto)
   4. *LA ZOWI — La Reina del Sur Tour* (Gráfico)
   5. *"SIN CARNÉ" — Starring Bad Gyal* (Gráfico)
   6. *"Quiero Decirte" — Abraham Mateo y Ana Mena* (Gráfico)
   - El plan contempla las **6 obras** dentro de `portfolioData.ts` y deja contadores dinámicos derivados del array (evitando hardcodear `5` o `6`).
3. **Corrección ortográfica obligatoria:** En la Disciplina `01`, usar **`Modelado y Renderizado 3D`** (corregir «Modelazo» de la lámina original).
4. **Banda divisoria faltante en láminas:** Crear la banda negra `02 Diseño de Producto` manteniendo idéntica geometría, tipografía y flecha curva que `01` y `03`.
5. **Campos pendientes de confirmar por el autor** (centralizados como constantes editables con comentario `TODO:` en `src/data/portfolioData.ts`):
   - Ortografía exacta de la colaboradora de *Entorno arquitectónico*: `"Clara Rodrigo ..."`
   - Email de contacto directo
   - Enlaces de redes (LinkedIn, Behance, Instagram)
   - Archivo definitivo del CV descargable (`public/cv-miguel-bermudez.pdf`)
   - Año exacto de realización de cada proyecto
   - Software específico empleado por proyecto
   - Assets definitivos en alta resolución (retrato, renders 3D, logo multicolor BMO + render de estudio, 3 carteles verticales y futuros materiales TFG)

---

## 2. Sistema de Diseño y Guardrails Estéticos

### 2.1 Tokens Visuales (`src/index.css`)
```css
:root {
  --bg-light: #FFFFFF;
  --bg-dark: #000000;
  --fg-light: #000000;
  --fg-dark: #FFFFFF;
  --border-subtle-light: #E5E5E5;
  --border-subtle-dark: #262626;
  --text-muted-light: #525252; /* Contraste ~7.7:1 sobre #FFFFFF (WCAG AAA) */
  --text-muted-dark: #A3A3A3;  /* Contraste ~8.3:1 sobre #000000 (WCAG AAA) */
  --radius-editorial: 0px;
  --portrait-frame-width: 5px; /* Rango 4px–6px */
}
```

### 2.2 Tipografía
- **Display / Titulares:** `Archivo` o `Inter Tight` (alternativa: `Plus Jakarta Sans`), pesos `700–900`, con fallback local `"Helvetica Neue", Helvetica, Arial, sans-serif`.
  - Hero `"Portafolio"`: tracking `-0.055em`, escala fluida `clamp(...)` ajustada para ocupar todo el ancho sin overflow horizontal.
  - Secciones `"Hola!"`, `"Índice"` y divisores `01 / 02 / 03`: tracking `-0.04em`.
- **Cuerpo / Metadatos:** `Inter` o `DM Sans`, pesos `300`, `400`, `500`, `600`.
  - Subtítulos editoriales (portada e índice): `font-weight: 300`.
  - Años, notas académicas, contadores e índices (`01`, `02`, `03`): `font-variant-numeric: tabular-nums`.
- **Carga óptima:** Precargar fuentes (`preconnect` + `display=swap` o `@fontsource`) para evitar FOIT y minimizar CLS.

### 2.3 Motivos Gráficos de Marca
- **Flecha curva vectorial (`CurvedArrow.tsx`):** SVG monocromático fiel al trazo fino de las láminas negras, con `stroke="currentColor"` y micro-animación horizontal al hover en capítulos y CTAs.
- **Líneas horizontales `1px solid`:** Estructura de fichas técnicas industriales en Índice, CV y metadatos de obra.
- **Marco negro grueso recto (`4px–6px`):** Uso **exclusivo** del retrato personal en *Hola!* (`0px` de radio).

### 2.4 Prohibiciones Estrictas (Anti-patrones)
- Sin degradados neón ni fondos coloridos en la interfaz.
- Sin glassmorphism excesivo ni tarjetas con `border-radius` pronunciado.
- Sin sombras pesadas (`box-shadow` dramáticos).
- Sin iconos de colores (Lucide siempre monocromático `currentColor`).
- Sin estética genérica de plantilla de portafolio de desarrollador.
- Ninguna obra (especialmente carteles verticales) debe recortarse: usar `object-contain` / proporciones nativas respetadas.

---

## 3. Arquitectura Objetivo de Archivos

```text
Portafolio-Ing-Migue-_Bermúdez/
├── public/
│   ├── favicon.svg                # Monograma minimalista MBV.
│   └── cv-miguel-bermudez.pdf     # Placeholder / ruta lista para CV final
├── src/
│   ├── assets/
│   │   ├── images/                # Retrato, renders 3D, BMO (logo + render + galería futura), 3 carteles
│   │   └── logos/                 # 8 SVGs monocromáticos (5 CAD/3D + 3 Gráfico)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Header fijo adaptativo (inversión blanco/negro según sección)
│   │   │   ├── IndexOverlay.tsx   # Menú editorial fullscreen negro
│   │   │   └── Footer.tsx         # Cierre negro de contacto (copia de email + redes)
│   │   ├── sections/
│   │   │   ├── Hero.tsx           # Portada monumental "Portafolio"
│   │   │   ├── About.tsx          # "Hola!" + retrato enmarcado + datos clave
│   │   │   ├── Resume.tsx         # CV 2 columnas + filtro de software + imprimir/PDF
│   │   │   ├── EditorialIndex.tsx # Índice interactivo 01/02/03 con preview hover (desktop)
│   │   │   ├── ChapterDivider.tsx # Banda negra reutilizable con flecha curva y contador
│   │   │   ├── Works3D.tsx        # 01 Modelado y Renderizado 3D (grid asimétrico 12 col)
│   │   │   ├── ProductShowcase.tsx# 02 Diseño de Producto (BMO destacado + ranuras TFG/CAD)
│   │   │   └── GraphicGallery.tsx # 03 Diseño Gráfico (3 columnas, aspect-[3/4] object-contain)
│   │   └── ui/
│   │       ├── CurvedArrow.tsx    # Flecha SVG reusable de la marca
│   │       ├── ProjectModal.tsx   # Caso de estudio / Lightbox con teclado y zoom
│   │       ├── SoftwareGrid.tsx   # Retícula filtrable de los 8 softwares
│   │       └── ReadingProgress.tsx# Barra superior fina ligada a useScroll
│   ├── data/
│   │   └── portfolioData.ts       # Fuente única de verdad (100% tipada y editable)
│   ├── types/
│   │   └── portfolio.ts           # Interfaces TS (Project, Discipline, ResumeEntry, etc.)
│   ├── hooks/
│   │   └── useActiveTheme.ts      # IntersectionObserver para inversión claro/oscuro del Navbar
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 4. Plan de Ejecución por Fases

### Fase 0 — Preparación y Migración Técnica
- [x] Confirmar ubicación definitiva del código (mantener subcarpeta `Portafolio-Ing-Migue-_Bermúdez/` o renombrar/subir a raíz). → Se mantiene la raíz del repositorio como carpeta del proyecto Vite.
- [x] Revisar si la skill `impeccable` / guías `frontend-design` están activas antes de codificar UI; respetar sus principios de tensión tipográfica, ritmo espacial y cero estética genérica. → Skill `impeccable` revisada; el brief del plan manda sobre el sistema visual.
- [x] Instalar dependencias en la carpeta del proyecto Vite (usando `pnpm`):
  - Producción: `framer-motion`, `lucide-react`
  - Desarrollo: `typescript`, `tailwindcss`, `@tailwindcss/vite` (verificar compatibilidad con Vite 8) → Añadido también `@types/node`.
- [x] Crear `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` (modo `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`).
- [x] Migrar `vite.config.js` → `vite.config.ts`, `src/main.jsx` → `src/main.tsx`, `src/App.jsx` → `src/App.tsx`; eliminar `src/App.css` si deja de usarse. → Eliminados también los assets de plantilla (`hero.png`, `react.svg`, `vite.svg`, `public/icons.svg`).
- [x] Actualizar `index.html`: `lang="es"`, `<title>Miguel José Bermúdez — Portafolio de Diseño Industrial</title>`, metadatos SEO / Open Graph y carga de tipografías (*Archivo* / *Inter Tight* + *Inter*). → Incluido favicon monograma `MBV.` en `public/favicon.svg`.
- [x] Configurar `src/index.css` con `@import "tailwindcss"`, variables CSS de `<design_system>`, `tabular-nums`, smooth scroll, estilos `@media print` para el CV y soporte `prefers-reduced-motion`.

**Criterio de salida:** `pnpm run build`, `pnpm exec tsc --noEmit` y `pnpm run lint` finalizan sin errores. → Verificado (el typecheck real de los proyectos referenciados se ejecuta con `pnpm run typecheck` → `tsc -b`).

---

### Fase 1 — Modelo de Datos Tipado y Assets Placeholder
- [x] Crear `src/types/portfolio.ts` con interfaces estrictas:
  - `SiteConfig` / `ContactInfo` (email, ubicación, LinkedIn, Behance, Instagram, `cvPdfUrl`, estado TFG)
  - `DisciplineId = '3d' | 'product' | 'graphic'`
  - `Discipline` (`id`, `number`, `title`, `subtitle`, `description`, `anchorId`, `previewImage`)
  - `SoftwareCategory = 'all' | 'cad-3d' | 'graphic'`
  - `SoftwareItem` (`id`, `name`, `category`, `iconSrc`)
  - `EducationEntry`, `ExperienceEntry`, `LanguageEntry`, `CourseEntry`, `SkillGroup`
  - `ProjectMedia` (`src`, `alt`, `caption?`, `aspectRatio?`, `kind: 'render' | 'poster' | 'logo' | 'sketch' | 'cad' | 'photo'`, `placeholderLabel?`)
  - `Project` (`id`, `slug`, `disciplineId`, `title`, `subtitle?`, `role`, `collaborators?`, `year?`, `software?`, `description`, `credits?`, `featured?`, `gallery: ProjectMedia[]`, `futureSlots?`, `reviewNote?`)
  - Añadidos: `NavItem`, `SocialLink`, `SeoConfig`, `SoftwareGroup`, `SoftwareCategoryFilter`, `AboutContent`, `AboutHighlight`, `ResumeData`, `ProjectFutureSlot` y `MediaKind`.
- [x] Crear `src/data/portfolioData.ts` como **única fuente de verdad**, incluyendo:
  - Portada (`Portafolio`, nombre completo, titulación).
  - Los **5 párrafos íntegros** de la sección `Hola!` + resumen rápido (Sevilla/Cádiz, Estado TFG, Prácticas DIACO 2026). → Texto transcrito literalmente de la lámina original.
  - Todo el **CV exacto**: Educación (3 registros con notas `7,73`, `9,76`, Matrícula de Honor en Informática y beca `2026/2027`), Experiencia (`2026 — DIACO Muebles A Medida`), 8 Softwares (`CAD / 3D / Ingeniería` y `Diseño Gráfico / Postproducción`), Idiomas (`Español`, `Inglés B2 — Cambridge`), Cursos/Eventos (`Domestika` x4, `OFFF Sevilla`), Habilidades (`Diseño` x6, `Personales` x6). → Datos corregidos con la lámina CV: grado 2022–2027, bachillerato 2019–2021 (IES Cornelio Balbo, 9,76), conservatorio 2012–2018; Domestika = Photoshop, Lightroom Classic, Premiere Pro e Illustrator; OFFF = «Positioning Seville: 2029 and Beyond».
  - Las **3 Disciplinas** (`01 Modelado y Renderizado 3D` — errata corregida, `02 Diseño de Producto`, `03 Diseño Gráfico`).
  - Las **6 Obras** con sus títulos, subtítulos, créditos y comentarios `TODO:` claros (ej. confirmar ortografía exacta de `"Clara Rodrigo ..."` en *Entorno arquitectónico*; añadir `year`, `software`, `email`, redes). → **Actualizado:** las 21 láminas originales aportadas por el autor revelan **13 obras reales** (3 de 3D, 2 de Producto, 8 de Gráfico). El catálogo las recoge todas; los contadores siguen derivándose del array.
  - Ranuras preparadas en *BMO — Sacapuntas eléctrico* para bocetos, planos CAD / vistas técnicas y un futuro visor 3D opcional; más ejemplo comentado para agregar rápidamente el TFG o nuevos proyectos. → Bocetos, CAD, renders y prototipado ya están cubiertos con material real; `futureSlots` reserva planos acotados, visor 3D y vídeo de funcionamiento.
- [x] Preparar estructura `src/assets/images/` y `src/assets/logos/`:
  - Placeholders tipográficos monocromáticos limpios (SVG/componentes con estética editorial) cuando aún falte la imagen real, de modo que todo el layout mantenga proporciones exactas sin romper el diseño ni usar fotos stock ajenas. → Sustituidos por recortes reales extraídos de las láminas (mejor material disponible); las láminas fuente se conservan en `src/assets/images/fuente/`. Los recortes son de baja resolución (800×450 de origen) y deberán reemplazarse por los archivos finales en alta resolución.
  - Los 8 iconos SVG monocromáticos (`SolidWorks`, `Rhinoceros 3D`, `CATIA`, `Autodesk Inventor`, `Autodesk AutoCAD`, `Adobe Photoshop`, `Adobe Illustrator`, `CorelDRAW`) con `currentColor` y caja uniforme. → Creados como SVGs provisionales (viewBox 48×48, `currentColor`) en `src/assets/logos/`.

**Criterio de salida:** Cero strings de contenido duplicados o hardcodeados en componentes; `portfolioData.ts` compila bajo TypeScript estricto. → Verificado con `pnpm run typecheck`, `pnpm run lint` y `pnpm run build`. `App.tsx` es solo un shell temporal de validación hasta la Fase 3.

---

### Fase 2 — Primitivas UI, Navegación y Sistema Editorial
- [x] `src/components/ui/CurvedArrow.tsx`: Componente SVG parametrizable (tamaño, `strokeWidth`, dirección y variante de hover con `framer-motion`). → Trazo reconstruido a partir de la flecha de las láminas originales (asta horizontal + dos barbas cóncavas, `viewBox 96×48`, `currentColor`). Soporta `direction` (`right`/`left`), `size`, `strokeWidth` y `effect` (`nudge`/`draw`/`none`); hereda el estado `hover` de ancestros `motion` y se desactiva con `prefers-reduced-motion`.
- [x] `src/components/ui/ReadingProgress.tsx`: Barra superior de `1px–2px` impulsada por `useScroll` + `useSpring` (color adaptativo según contraste de sección). → 2px, `origin-left`, color `bg-ink`/`bg-canvas` según el tema recibido; sin spring cuando el usuario pide movimiento reducido.
- [x] `src/hooks/useActiveTheme.ts`: Hook con `IntersectionObserver` que detecta si el viewport superior está sobre una sección clara (`#FFFFFF`) o negra (`#000000`) para invertir el estilo del `Navbar` con transición suave. → Sondea una banda de 1px a la altura del header (`probeOffset = 72`) y prioriza la sección `[data-theme]` más profunda cuando hay anidamientos (banda negra dentro de sección clara). Se recalcula con `resize` y cambios del DOM.
- [x] `src/components/layout/Navbar.tsx`:
  - Marca `MBV.` a la izquierda.
  - Enlaces compactos (`Sobre mí`, `CV`, `Proyectos`, `Contacto`).
  - Trigger `Índice` (abre `IndexOverlay`) y enlace/botón `CV PDF`.
  - Versión móvil limpia y accesible (sin saturar la barra superior).
  - → Header fijo de 64px con inversión claro/oscuro (`data-nav-theme`). Enlaces visibles desde `lg`; en móvil solo marca + `Índice`. `CV PDF` descarga si `cvPdfUrl` existe o imprime/guarda como PDF con `window.print()` mientras sea `null`.
- [x] `src/components/layout/IndexOverlay.tsx`:
  - Overlay fullscreen `#000000` con `AnimatePresence`.
  - Navegación directa a `Hola!`, `CV`, `01`, `02`, `03` y `Contacto`, con flechas curvas y cierre por tecla `ESC` o clic fuera, además de bloqueo de scroll del `body` y retorno de foco al disparador.
  - → `role="dialog"`, `aria-modal`, `aria-labelledby`, trampa de foco (`Tab`/`Shift+Tab`), foco inicial en «Cerrar índice», bloqueo de scroll en `html`/`body` y scrollbar oscuro discreto (`.scrollbar-editorial`). Enlaces construidos desde `portfolioData` (sin texto duplicado); el scroll al ancla se ejecuta tras cerrar y restaurar el scroll.
- [x] `src/components/sections/ChapterDivider.tsx`:
  - Banda editorial negra a ancho completo con número `tabular-nums` (`01`, `02`, `03`), título grande (`-0.04em`), contador dinámico de piezas y `CurvedArrow` animada.
  - → Marca `data-theme="dark"` para la inversión del header; `id` opcional con `scroll-mt-16` y `aria-labelledby`; la flecha se desplaza con el hover de toda la banda.

**Criterio de salida:** Navegación adaptativa claro/oscuro fluida, overlay accesible por teclado y componentes base sin lógica acoplada. → Verificado en `pnpm run preview` (Chromium): inversión del header al cruzar las bandas negras, overlay con foco atrapado, `ESC`, retorno de foco, `aria-expanded`, navegación por anclas y ausencia de scroll horizontal en 375, 768, 1280 y 1920px.

---

### Fase 3 — Secciones Narrativas Principales (Portada, Perfil, CV, Índice)
- [x] `src/components/sections/Hero.tsx`:
  - Altura `min-h-[90vh]` / `100svh` bien equilibrada.
  - Display gigante `Portafolio` a ancho de pantalla (`clamp()` calibrado en 320px–1920px sin scrollbar horizontal).
  - Sub-etiqueta izquierda (`Miguel José Bermúdez Vendoiro`) y derecha (`Ingeniero en Diseño Industrial y Desarrollo del Producto`) con `font-weight: 300`.
  - Entrada tipo imprenta sutil (`opacity` + `clipPath`/`y` contenido, sin rebote) y parallax tipográfico muy leve con `useScroll` + `useTransform`.
  - → `min-h-svh`, entrada contenida desde debajo de la línea base (`y: 140%` → `0` + `opacity`) y parallax de 72px sobre el titular. La escala usa la utilidad `.hero-display` con `cqw` (`clamp(2.5rem, calc(100cqw / 4.75), 30rem)`) y `container-type: inline-size`: ocupa exactamente el ancho útil, excluye el scrollbar clásico y se verificó de 320px a 1920px sin desbordes.
- [x] `src/components/sections/About.tsx` (`Hola!`):
  - Layout asimétrico en retícula de 12 columnas.
  - Retrato vertical con **borde negro sólido recto (`4px–6px`)** sobre `#FFFFFF`, `0px` de radio.
  - Narrativa íntegra (5 párrafos) con ancho de lectura óptimo (`max-w-[62ch]`) y ficha inferior/lateral con datos clave (Ubicación Sevilla/Cádiz, Estado TFG, Prácticas DIACO 2026) separados por líneas `1px`.
  - → Retrato `md:col-span-4 lg:col-span-5` con marco de `var(--portrait-frame-width)` (5px) y pie de foto; narrativa y ficha `dl` de 4 filas a la derecha (`md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7`). La ficha pasa a dos columnas solo desde `lg` para evitar columnas estrechas en tablet.
- [x] `src/components/sections/Resume.tsx` (`CV`) + `src/components/ui/SoftwareGrid.tsx`:
  - Dos columnas limpias sobre `#FFFFFF` con líneas horizontales `1px` estilo ficha técnica industrial.
  - Bloque **Software** con filtros suaves (`Todos` / `CAD & 3D` / `Gráfico`) usando `layout` / `AnimatePresence` discreto y retícula monocromática de los 8 SVGs.
  - Botón dual: **Descargar CV PDF** (cuando `cvPdfUrl` exista) y/o **Imprimir CV** (`window.print()` con hoja de estilos limpia).
  - → Dos columnas desde `lg` (apiladas en móvil/tablet); títulos de bloque en `resume.headings` y microcopy en `siteConfig.ui`. `SoftwareGrid` recibe datos por props, usa `aria-pressed`, fondo activo deslizante con `layoutId` y `AnimatePresence mode="popLayout"`. Acciones con `data-print-hide`.
- [x] `src/components/sections/EditorialIndex.tsx` (`Índice`):
  - Composición fiel al original: gran espacio negativo arriba-izquierda y lista numerada abajo-derecha (`01`, `02`, `03`).
  - Smooth scroll a cada capítulo y **preview flotante discreta** de la disciplina al pasar el cursor (solo escritorio `hover: hover`, sin degradar móvil ni generar layout shift).
  - → Lista a la derecha (`md:w-[62%] lg:w-[48%]`) con líneas negras de 1px; preview `fixed` anclada a la izquierda de la lista que acompaña al cursor en vertical, visible solo con `(hover: hover) and (pointer: fine)` y `lg+`, con `aria-hidden` y sin alterar `scrollHeight`.

**Criterio de salida:** Fidelidad compositiva con las láminas originales, responsive sólido desde `375px` hasta `1920px` y cero desbordes horizontales. → Verificado en Chromium headless (320, 360, 375, 414, 768, 1024, 1280, 1440 y 1920px): sin scroll horizontal ni elementos desbordados; anclas del navbar a 64px; overlay → capítulo con header invertido; filtros de software (8 / 5 / 3 piezas); preview del índice sin layout shift; `@media print` oculta navbar y acciones del CV.

---

### Fase 4 — Catálogo de Obras por Capítulo y Caso de Estudio / Lightbox
- [x] Barra de **filtrado rápido de disciplinas** (`Todas` / `01 3D` / `02 Producto` / `03 Gráfico`) discreta y monocromática antes o anclada a los capítulos, permitiendo saltar o aislar disciplinas sin perder el hilo editorial.
  - → `src/components/ui/DisciplineFilter.tsx` + integración en `App.tsx`: barra `h-12` (`data-print-hide`) anclada con `sticky top-16` dentro de `#catalogo` (ocupa la franja 64→112px bajo el header). Cada opción es un botón con `aria-pressed`, etiquetas completas desde `sm` y cortas en móvil (`Todas`, `3D`, `Producto`, `Gráfico`) conservando el `aria-label` completo (`01 3D`…); contador dinámico `formatPieceCount` (`aria-live="polite"`, oculto en `<sm`) y píldora negra deslizante con `layoutId`. Al aislar una disciplina se actualiza el hash (`history.replaceState`) y se aterriza en su capítulo a 112px (`ChapterDivider` con `scroll-mt-28`); `Todas` aterriza en `#catalogo` a 64px. `IndexOverlay` recibe `onNavigate` para restaurar el catálogo completo si el enlace apunta a una disciplina filtrada, y un listener de `hashchange` en `App` mantiene el filtro sincronizado con enlaces directos.
- [x] `src/components/sections/Works3D.tsx` (**01 — Modelado y Renderizado 3D**):
  - Encabezado con `ChapterDivider` (`01 Modelado y Renderizado 3D`).
  - Grid asimétrico 12 columnas (ej. 5/7 o 40/60) destacando *Entorno arquitectónico* y *Composición de la imagen*.
  - Metadatos discretos al pie (`Título`, `Tipo / Colaboración`, línea `1px`, trigger de inspección).
  - → Dos obras destacadas con `WorkCard`: *Composición de la imagen* (`md:col-span-7`, paisaje) y *Entorno arquitectónico* (`md:col-span-4 md:col-start-9 md:mt-24`, retrato desplazado). La obra secundaria (*Render y Animación de Producto*) se resuelve como fila editorial 4/8 con ficha (`dl`), descripción, CTA y galería completa clicable que abre el visor en la imagen pulsada.
- [x] `src/components/sections/ProductShowcase.tsx` (**02 — Diseño de Producto**):
  - Encabezado con `ChapterDivider` (`02 Diseño de Producto`) — banda negra coherente con 01 y 03.
  - Showcase full-width de **BMO — Sacapuntas eléctrico** (colaboración: Pedro Romero López): logo pixelado multicolor + render de estudio sobre fondo blanco + ficha técnica lateral minimalista.
  - Ranuras preparadas y extensibles (ocultables automáticamente si aún están vacías o mostrables en modo ficha futura) para **bocetos**, **vistas técnicas / planos CAD**, **futuro visor 3D opcional** y **próximos proyectos / TFG**.
  - → Showcase 7/5 (logo + render principal a la izquierda; ficha `dl` con colaboración, rol, software y año, descripción, créditos y CTA negro a la derecha), derivado de `productShowcase` en `portfolioData.ts`. Galería de proceso («Del concepto al prototipo») en `columns-1 sm:columns-2 lg:columns-3` con `break-inside-avoid`; 3 ranuras futuras con borde discontinuo y estado «En preparación» que se ocultan solas si `futureSlots` está vacío; filas editoriales 5/7 para el resto de proyectos (HW 550).
- [x] `src/components/sections/GraphicGallery.tsx` (**03 — Diseño Gráfico**):
  - Encabezado con `ChapterDivider` (`03 Diseño Gráfico`) y subtítulo *"Carteles de eventos y vídeos musicales"*.
  - Retícula limpia de 3 columnas (`1` en móvil, `2` en tablet, `3` en escritorio).
  - Contenedores `aspect-[3/4]` con `object-contain` para que **ningún cartel se recorte jamás** (*LA ZOWI*, *"SIN CARNÉ" — Bad Gyal*, *"Quiero Decirte" — Abraham Mateo y Ana Mena*), respetando íntegramente su color y tipografía original.
  - → `WorkCard frame="poster"` (`aspect-[3/4]`, `object-contain`, `p-3 md:p-4`) para las 8 piezas gráficas (7 carteles + Diseño de logotipos), con retícula `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`.
- [x] `src/components/ui/ProjectModal.tsx` (Caso de estudio + Lightbox de alta resolución):
  - Vista modal editorial en blanco/negro (máximo protagonismo a la obra).
  - Información: título, disciplina, colaboración, año y software (los campos vacíos se omiten en producción para mantener limpieza visual; solo se indica pendiente en comentarios de `portfolioData.ts`).
  - Galería multi-imagen con controles `←` / `→` (clic y teclado), indicador `01 / N`, cierre por `ESC` y clic en backdrop.
  - Modo **zoom limpio** sobre renders y carteles para apreciar texturas, tipografía y créditos cinematográficos.
  - Gestión de accesibilidad: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, trampa de foco y bloqueo de scroll de fondo.
  - → Hoja editorial a pantalla completa sobre marco negro: cabecera con disciplina, contador `01 / N` y Cerrar; escenario de imagen (8/12) + barra de caption, flechas, `Ampliar` y tira de miniaturas; ficha lateral (4/12) con título `h2#project-modal-title`, subtítulo, párrafos, `dl` (Disciplina, Colaboración, Año, Software, Rol — los vacíos se omiten; `reviewNote` nunca se renderiza) y créditos. Navegación en bucle con botones, miniaturas y teclado; zoom como capa `fixed` negra con contador, flechas y `Reducir`, dejando la hoja `inert` + `aria-hidden`. Foco inicial en Cerrar, trampa de `Tab`, `ESC` por capas (zoom → modal), cierre por backdrop, bloqueo de scroll en `html`/`body` y retorno de foco al disparador; animaciones solo de `opacity` para no romper los `fixed` internos. `WorkCard` compartido con patrón de botón extendido (`::after`) y anillo de foco en la tarjeta completa.

**Criterio de salida:** Todas las obras se inspeccionan en alta resolución sin recortes ni saltos de layout (CLS = 0), y el añadir un 7.º proyecto (ej. TFG) solo exige añadir un objeto en `portfolioData.ts`. → Verificado en Chromium headless: las 13 obras (26 disparadores) abren su caso de estudio con la galería completa (BMO 9, HW 550 4, Render y animación 3, resto 1–2); filtros `Todas` 13 / `01 3D` 3 / `02 Producto` 2 / `03 Gráfico` 8 piezas con anclas a 112px y barra sticky a 64px; sin scroll horizontal en 320, 360, 375, 414, 768, 1024, 1280, 1440 y 1920px; CLS = 0 en carga, scroll, clic real en filtro y apertura/cierre del modal; consola sin errores.

---

### Fase 5 — Footer / Contacto Directo
- [x] `src/components/layout/Footer.tsx`:
  - Bloque negro `#000000` de cierre a gran escala (min-height generoso).
  - Titular monumental `¿Hablamos?` o `Contacto` + `CurvedArrow` animada.
  - Email configurable con **copia en un clic** + notificación *toast* minimalista monocromática (sin librerías externas).
  - Enlaces externos configurables (`LinkedIn`, `Behance`, `Instagram`) con `rel="noopener noreferrer"`; si un enlace no está definido aún, se oculta limpiamente o se gestiona desde `SiteConfig`.
  - Ubicación (`Sevilla / Cádiz, España`) y crédito `© 2026 Miguel José Bermúdez Vendoiro`.
  - → `<footer id="contacto" data-theme="dark" data-print-hide aria-labelledby="contacto-title">` con `min-h-[82svh]` (`md:min-h-[86svh]`), cabecera «Contacto» + `CurvedArrow`, `h2` monumental «¿Hablamos?» (`clamp(2.75rem,13.5vw,13rem)`) y descripción. Retícula 12 columnas: email grande (`mailto:`) + botón «Copiar email» a la izquierda; ficha `dl` (Ubicación, Teléfono `tel:`) y lista de redes a la derecha. Pie con crédito y enlace «Volver arriba» (`#inicio`). Redes derivadas de `siteConfig.contact` (`LinkedIn`/`Behance` nulos se omiten; solo Instagram visible) con `target="_blank"` + `rel="noopener noreferrer"` y aviso `sr-only` de pestaña nueva. Copia con `navigator.clipboard.writeText` y fallback `<textarea>` + `document.execCommand('copy')` (devuelve el foco al botón); toast propio con `AnimatePresence` en región `role="status"` `aria-live="polite"` siempre montada, autocultado a los 3,2 s, reiniciable con clics repetidos y respetuoso con `prefers-reduced-motion`. Textos y etiquetas en `footerContent` + `siteConfig.ui` (commits `9437705`, `165efcd`); `App.tsx` sustituye el bloque provisional por `<Footer />` (`55a9fd7`).

**Criterio de salida:** Interacción de copia de email fiable (con fallback en entornos sin `navigator.clipboard`) y contraste AAA. → Verificado en Chromium headless: copia principal (Clipboard API), fallback sin `navigator.clipboard`, rechazo de `writeText`, fallo de `execCommand` y lectura real del portapapeles; toast anunciado y autocultado; contraste mínimo 8,33:1 en los 15 textos visibles del footer; sin scroll horizontal en 320–1920px; CLS = 0; consola sin errores.

---

### Fase 6 — Pulido Visual, Rendimiento y Auditoría de Calidad (QA)
- [x] **Revisión de dirección de arte:** Verificar tensión de escala, alineación matemática de la retícula de 12 columnas, consistencia de `1px` y ausencia de estilos genéricos. Confirmar que el único color en pantalla proviene de las obras y del logo BMO. → Auditado sobre el DOM renderizado: `border-radius` 0 y `box-shadow: none` en todos los nodos, colores computados solo en escala de grises (`nonGray: []`), líneas de 1px y retícula de 12 columnas conservadas; el color queda en las imágenes de obras y en el logo BMO.
- [x] **Rendimiento multimedia:**
  - `loading="lazy"` y `decoding="async"` en imágenes bajo el pliegue; `fetchPriority="high"` únicamente en el Hero/retrato si aplica. → Las 32 imágenes del DOM usan `loading="lazy"` y `decoding="async"` (incluidas las del visor); el Hero es tipográfico sin imagen LCP, por lo que no aplica `fetchPriority`.
  - Definir `width`/`height` o `aspect-ratio` en todos los contenedores multimedia para garantizar **CLS ≈ 0**. → Verificado: 0 imágenes sin proporción; `ProjectModal` reserva el escenario con `aspectRatio` y `decoding="async"`. CLS 0 en 375×812, 768×1024, 1280×720, 1440×900 y 1920×1080, y 0 al abrir el modal BMO en frío con red lenta y caché desactivada.
  - Recomendación de entrega de assets finales: WebP/AVIF optimizado para renders (ancho máx. 1800–2400px para Lightbox) y carteles verticales sin compresión agresiva en texto fino. → Documentado en `README.md`; los archivos definitivos siguen pendientes de que el autor los entregue (ver §6).
- [x] **Accesibilidad (WCAG AA+):**
  - Contraste verificado en textos muted sobre blanco (`#525252`) y negro (`#A3A3A3`). → 219 textos visibles auditados: 0 fallos AA/AAA, mínimo 7,81:1 (objetivo AAA); el contraste de los botones de filtro activos se comprobó manualmente sobre la píldora negra (21:1).
  - Jerarquía semántica (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, único `<h1>` en Hero). → Axe-core 4.10.2: 0 violaciones en la página principal (1440 y 390), `IndexOverlay`, `ProjectModal` y zoom; único `h1`, sin ids duplicados, sin controles sin nombre accesible. Corregido: etiqueta propia para la navegación del overlay (`indexOverlayNav`), `<header>` interno del modal sustituido por `<div>`, ficha lateral con scroll enfocable (`tabIndex=0` + `aria-label`), `aria-controls` solo mientras el overlay está montado y áreas táctiles ≥ 24×24 px (navbar, overlay, footer; el skip link solo mide 1×1 mientras está oculto).
  - Estados `:focus-visible` nítidos en blanco/negro sin anillos de color por defecto. → `outline: 2px solid currentColor` con offset 4px en `index.css`.
  - `MotionConfig reducedMotion="user"` envolviendo `App.tsx`. → Presente en `App.tsx`.
  - Textos alternativos (`alt`) descriptivos para cada obra y retrato. → 0 imágenes sin `alt`; miniaturas e iconos decorativos usan `alt=""` + `aria-hidden="true"`.
- [x] **Verificación técnica automatizada:**
  - `pnpm exec tsc --noEmit` → exit 0 (el `tsconfig.json` solución tiene `files: []`; el chequeo real es `pnpm run typecheck` → `tsc -b`).
  - `pnpm run lint` (`oxlint`) → exit 0.
  - `pnpm run build` → exit 0.
  - Probar `pnpm run preview` en viewports `375×812`, `768×1024`, `1280×720`, `1440×900` y `1920×1080`. → QA de flujo completa con CDP/Chromium headless: 0 fallos en los 5 viewports.
  - Probar flujo completo: navegación por anclas, inversión de color del `Navbar`, `IndexOverlay` con `ESC`, filtros de software, `ProjectModal` con flechas/zoom/`ESC`, copia de email y vista `@media print`. → Todos verificados en los 5 viewports (ver §7).
- [ ] **Auditoría de cierre pre-producción:**
  - Validar que no quedan `TODO:` visibles en la UI ni placeholders temporales. → Verificado: 0 textos `TODO`/`FIXME`/placeholders visibles en el DOM; los `TODO(confirmar)` son comentarios de datos y las ranuras «En preparación» son contenido explícito del showcase BMO.
  - Verificar ortografía de `"Clara Rodrigo ..."` y enlaces reales. → Enlaces internos y externos visibles revisados; la ortografía de colaboradoras, LinkedIn/Behance y años/software siguen pendientes de confirmación del autor (marcados como `TODO(confirmar)` en `portfolioData.ts`).
  - Despliegue (Vercel / Netlify / Cloudflare Pages) desde build `dist/` con rutas estáticas correctas. → Pendiente de credenciales del autor (los CLI de hosting no están instalados en el entorno); pasos documentados en `README.md`. El build `dist/` está listo y la navegación es solo por hash, por lo que no requiere rewrites SPA.

---

## 5. Orden Recomendado de Entrega / Sprints

| Sprint | Alcance | Resultado Tangible |
| :--- | :--- | :--- |
| **1. Base** | Fase 0 + Fase 1 | Proyecto TS + Tailwind + Framer Motion + `portfolioData.ts` completo |
| **2. Editorial Core** | Fase 2 + Fase 3 | Portada, `Hola!`, `CV` filtrable, `Índice`, `Navbar` adaptativo y `IndexOverlay` |
| **3. Galería y Modal** | Fase 4 + Fase 5 | Secciones `01/02/03`, showcase `BMO`, `ProjectModal` con zoom/teclado y Footer |
| **4. Assets & QA** | Fase 6 | Inserción de obras definitivas, optimización WebP/AVIF, WCAG AA y despliegue |

---

## 6. Checklist Rápida de Archivos a Entregar por Miguel antes de Publicar

- [ ] Retrato personal en alta resolución (para marco negro en `Hola!`)
- [ ] Render *Composición de la imagen* (frasco ámbar con tuercas hexagonales)
- [ ] Render *Entorno arquitectónico* (pabellón blanco sobre lámina de agua) + nombre completo confirmado de `"Clara Rodrigo ..."`
- [ ] Identidad pixelada multicolor *BMO* (preferible PNG transparente o SVG) + render de estudio sobre fondo blanco (+ bocetos/planos CAD opcionales)
- [ ] Cartel 1: *LA ZOWI — La Reina del Sur Tour*
- [ ] Cartel 2: *"SIN CARNÉ" — Starring Bad Gyal*
- [ ] Cartel 3: *"Quiero Decirte" — Abraham Mateo y Ana Mena*
- [ ] CV final en PDF (`public/cv-miguel-bermudez.pdf`)
- [x] Email (`miguel90es@gmail.com`), teléfono (`620 956 175`) e Instagram (`@miguelbdez.ph`) — tomados de la lámina de contacto
- [ ] LinkedIn, Behance y año/software exacto de cada proyecto

---

## 7. Registro de Ejecución

### 29/12/2026 — Fase 0 + Fase 1 completadas (rama `ai-changes`)

- **Entorno:** proyecto Vite en la raíz del repositorio; `pnpm` como gestor. Se reinstaló `node_modules` porque la copia inicial apuntaba al store virtual de otra ruta.
- **Stack operativo:** React 19 + Vite 8 + TypeScript 7 (`strict`, `noUnusedLocals`, `noUnusedParameters`) + Tailwind CSS 4 (`@tailwindcss/vite`) + Framer Motion + Lucide React; `oxlint`.
- **Scripts:** `dev`, `build` (`tsc -b && vite build`), `typecheck` (`tsc -b`), `lint`, `preview`.
- **Hallazgo importante:** durante la ejecución el autor incorporó **21 láminas originales** (800×450) del portafolio anterior. Se conservaron sin modificar en `src/assets/images/fuente/` y se usaron para:
  1. Transcribir el contenido real: 5 párrafos de «Hola!», CV completo, créditos, textos de BMO y HW 550, contacto.
  2. Recortar las imágenes individuales de cada obra en `src/assets/images/{perfil,3d,producto,grafico}/`.
  3. Ampliar el catálogo de 6 a **13 obras** (3 de 3D, 2 de Producto, 8 de Gráfico).
- **Calidad de assets:** los recortes derivan de capturas de 800×450 px, por lo que son válidos para desarrollar y maquetar, pero **no son aptos como entrega final**. Antes de publicar (Fase 6) deben sustituirse por los archivos originales en alta resolución —idealmente con los mismos nombres de archivo para no tocar los imports de `portfolioData.ts`.
- **Datos por confirmar (`TODO(confirmar)` en `src/data/portfolioData.ts`):**
  - Ortografía exacta de las colaboradoras: «Clara Rodrigo Penis» (3D) y «Laura Dalmau» (cartel de danza).
  - Año y software de cada obra (solo BMO tiene `software: ['SolidWorks']` confirmado; el año queda vacío).
  - LinkedIn, Behance y URL canónica de Instagram.
  - CV en PDF: `cvPdfUrl` permanece en `null` hasta que exista `public/cv-miguel-bermudez.pdf`.
  - Datos SEO pendientes: `og:url` y `og:image` (1200×630).
- **Iconos de software:** SVGs monocromáticos provisionales (monograma enmarcado, `viewBox="0 0 48 48"`, `currentColor`) en `src/assets/logos/`; sustituibles por los logotipos oficiales sin cambiar el tipo `SoftwareItem`.
- **Siguiente hito:** Fase 2 — `CurvedArrow`, `ReadingProgress`, `useActiveTheme`, `Navbar`, `IndexOverlay` y `ChapterDivider`.

### 29/12/2026 — Fase 2 completada (rama `ai-changes`)

- **Primitivas UI:** `CurvedArrow` (trazo reconstruido desde la lámina original, animación `nudge`/`draw` heredable por variantes de Framer Motion y respeto por `prefers-reduced-motion`) y `ReadingProgress` (2px, `useScroll` + `useSpring`, color invertido según tema).
- **Hook `useActiveTheme`:** `IntersectionObserver` con banda de sondeo de 1px bajo el header (`probeOffset = 72`). Resuelve el tema por geometría real y elige la sección `data-theme` más profunda, lo que permite bandas negras (`ChapterDivider`) dentro de secciones claras sin falsos positivos.
- **Navegación:** `Navbar` fijo con inversión `light`/`dark`, enlaces en `lg+` y versión móvil reducida a marca + `Índice`. Mientras `cvPdfUrl` sea `null`, «CV PDF» imprime/guarda el CV con `window.print()`.
- **`IndexOverlay`:** overlay negro a pantalla completa con `AnimatePresence`, índice derivado de `portfolioData`, foco inicial en el cierre, trampa de `Tab`, cierre con `ESC` o clic en zonas vacías, bloqueo de scroll y retorno de foco al disparador. Se añadió la utilidad `.scrollbar-editorial` para scrollbars oscuros discretos.
- **`ChapterDivider`:** banda negra con `data-theme="dark"`, número `tabular-nums` en gris `#A3A3A3`, título a `clamp()`, subtítulo, contador dinámico (`formatPieceCount`) y flecha animada al hover.
- **Microcopy:** nuevo tipo `UiLabels` en `src/types/portfolio.ts` y bloque `siteConfig.ui` en `portfolioData.ts` (sin textos de interfaz incrustados en componentes).
- **Shell temporal de `App.tsx`:** integra `MotionConfig reducedMotion="user"`, skip link, `ReadingProgress`, `Navbar`, `IndexOverlay`, secciones mínimas con datos reales y los tres `ChapterDivider`. Las secciones narrativas definitivas llegan en la Fase 3 y el catálogo en la Fase 4.
- **Validación manual (CDP/Chromium):** viewports 375×812, 768×1024, 1280×720 y 1920×1080 sin scroll horizontal; overlay y navegación por anclas comprobados en móvil y escritorio (el ancla aterriza a 64px, bajo el header). Se detectó y corrigió un desbordamiento del email en la sección temporal de contacto.
- **Siguiente hito:** Fase 3 — `Hero`, `About`, `Resume` + `SoftwareGrid` y `EditorialIndex`.

### 30/12/2026 — Fase 3 completada (rama `ai-changes`)

- **Modelo y datos:** `Discipline.previewAspect`, `ResumeData.headings` (`ResumeHeadings`), nuevas etiquetas en `UiLabels` (`downloadCv`, `printCvLabel`, `softwareFilterLabel`) y selector `getNavLabel(href)` para que las secciones tomen sus rótulos de `siteConfig.navItems` sin duplicar textos.
- **`Hero`:** titular `Portafolio` ajustado al ancho útil con la utilidad `.hero-display` (`container-type: inline-size` + `cqw`, divisor 4.75 calibrado con la anchura real de Archivo 900 y tracking `-0.055em`). Se descartó `vw` como unidad porque incluye el scrollbar clásico y provocaba recorte/desborde. Entrada con `y: 140%` → `0` dentro de una máscara con holgura vertical y parallax de 72px (`useScroll` + `useTransform`).
- **`About`:** retícula asimétrica de 12 columnas con retrato enmarcado a 5px (`--portrait-frame-width`), narrativa íntegra a `max-w-[62ch]` y ficha de 4 datos clave con líneas de 1px. Ajuste tras revisión en tablet: el retrato pasa a `col-span-4` en `md` y la ficha se apila hasta `lg`.
- **`Resume` + `SoftwareGrid`:** ficha técnica a dos columnas desde `lg` (apilada en móvil/tablet) con Educación, Experiencia laboral y Software a la izquierda; Idiomas, Cursos agrupados por entidad y Habilidades a la derecha. Filtros `Todos / CAD & 3D / Gráfico` con `aria-pressed`, indicador deslizante `layoutId` y `AnimatePresence mode="popLayout"`; botón dual de descarga (condicional a `cvPdfUrl`) e impresión.
- **`EditorialIndex`:** titular «Índice» arriba-izquierda y lista numerada abajo-derecha; preview flotante `fixed` con `useMotionValue` (sin springs para evitar vuelos de entrada), anclada a la izquierda de la lista, visible solo con `(hover: hover) and (pointer: fine)` y `lg+`, y sin cambios en `scrollHeight`.
- **Integración:** `App.tsx` sustituye las secciones provisionales por `Hero`, `About`, `Resume` y `EditorialIndex`. Las secciones narrativas llevan `scroll-mt-16` para que las anclas aterricen justo bajo el header (64px).
- **Validación (CDP/Chromium headless):**
  - Sin scroll horizontal ni elementos desbordados en 320, 360, 375, 414, 768, 1024, 1280, 1440 y 1920px, recorriendo la página completa.
  - Enlaces del navbar (`Sobre mí`, `CV`, `Proyectos`) aterrizan a 64px; `Contacto` llega al final de página.
  - Overlay → `03 Diseño Gráfico`: cierra, restaura scroll, banda a 64px y header invertido a `dark`; al volver arriba recupera `light`.
  - Filtros de software: 8 / 5 / 3 elementos con `aria-pressed` correcto; iconos SVG cargados.
  - `@media print`: navbar, barra de progreso, overlay y acciones del CV ocultos; contenido del CV visible.
  - Consola sin errores ni advertencias.
- **Siguiente hito:** Fase 4 — catálogo de obras (`Works3D`, `ProductShowcase`, `GraphicGallery`), barra de filtrado de disciplinas y `ProjectModal`.

### 30/12/2026 — Fase 4 completada (rama `ai-changes`)

- **Modelo y datos:** `Discipline.filterLabel`, `DisciplineFilterValue`, `ProductShowcaseContent` / `productShowcase` (textos del showcase BMO, galería de proceso, ranuras futuras y próximos proyectos), selectores `getProjectById` y `formatImageCount`, y nuevas etiquetas de `UiLabels` (filtros, inspección, cierre, navegación de galería, zoom, metadatos y estado de ranuras futuras).
- **`DisciplineFilter`:** barra monocromática de 48px con `aria-pressed`, píldora `layoutId`, etiquetas cortas en móvil con `aria-label` completo y contador `aria-live`; integrada en `App.tsx` como franja sticky bajo el header dentro de `#catalogo`.
- **`WorkCard`:** tarjeta reutilizable con botón extendido (`::after`) para que toda la pieza sea accionable sin anidar encabezados en `<button>`, marcos `native` (proporción real de la portada) y `poster` (`aspect-[3/4]` + `object-contain`), pie con título, subtítulo, colaboración, línea de 1px, número de imágenes y trigger «Inspeccionar».
- **Capítulos:** `Works3D` (retícula asimétrica 7/4 con fila secundaria 4/8 y galería clicable que abre el visor en la imagen pulsada), `ProductShowcase` (showcase BMO 7/5, galería de proceso en columnas, 3 ranuras futuras con borde discontinuo y filas editoriales para HW 550) y `GraphicGallery` (retícula 1/2/3 con 8 carteles en marco 3/4).
- **`ProjectModal`:** visor editorial con galería multi-imagen, teclado (`←` / `→` / `ESC`), miniaturas, modo zoom con `inert` + `aria-hidden` en la hoja de fondo, trampa de foco, bloqueo de scroll, retorno de foco y omisión de campos vacíos (`reviewNote` excluido). Se añadió la utilidad `.scrollbar-light` en `index.css`.
- **Navegación y anclas:** el filtro sincroniza el hash y aterriza a 112px (`ChapterDivider` pasa a `scroll-mt-28`); `IndexOverlay` incorpora `onNavigate` para restaurar el catálogo si el destino estaba filtrado; un listener de `hashchange` en `App` mantiene la coherencia con enlaces directos.
- **Validación (CDP/Chromium headless):**
  - `pnpm run typecheck`, `pnpm run lint` y `pnpm run build` en verde.
  - Sin scroll horizontal ni elementos desbordados en 320, 360, 375, 414, 768, 1024, 1280, 1440 y 1920px, recorriendo la página completa.
  - Filtros: `Todas` 13 piezas, `01 3D` 3, `02 Producto` 2, `03 Gráfico` 8; barra sticky a 64px; anclas de capítulo a 112px; overlay y `hashchange` restauran el catálogo cuando el destino estaba oculto; `prefers-reduced-motion` operativo; las 4 opciones caben sin scroll interno desde 320px.
  - Modal: las 13 obras (26 disparadores) abren su caso de estudio; BMO 9 imágenes, HW 550 4, Render y animación 3; flechas, botones, miniaturas y teclado en bucle; zoom con `inert` + `aria-hidden` y `ESC` sale del zoom antes de cerrar; clic en backdrop cierra y clic en la hoja no; foco inicial en Cerrar, trampa de foco y retorno al disparador; scroll bloqueado (comprobado con rueda real); campos vacíos omitidos (BMO sin Año, HW 550 sin Año/Software, LA ZOWI sin Año/Software) y `reviewNote` ausente; sin overflow interno en 320 y 360px.
  - Carteles: 8/8 con marco 3/4 y `object-contain` en la retícula; en el modal la imagen se muestra con su proporción nativa (sin recorte ni deformación).
  - CLS = 0 en carga + scroll, tras clic real en filtro y tras abrir/cerrar el modal con clic real; consola sin errores ni advertencias.
  - `@media print`: barra de filtros oculta y 3 capítulos visibles.
- **Siguiente hito:** Fase 5 — `Footer` negro de cierre (`¿Hablamos?`), copia de email con toast, redes, ubicación y crédito.

### 30/12/2026 — Fase 5 completada (rama `ai-changes`)

- **Modelo y datos:** interfaz `FooterContent` y `footerContent` (eyebrow, titular «¿Hablamos?», descripción, rótulos de email/ubicación/teléfono/redes y crédito `© 2026 Miguel José Bermúdez Vendoiro`), más etiquetas de interfaz (`copyEmail`, `emailCopied`, `copyEmailError`, `socialNavLabel`, `backToTop`, `opensInNewTab`). El email, el teléfono, la ubicación y las redes se siguen leyendo de `siteConfig.contact`.
- **`Footer`:** bloque negro `#000000` de cierre a pantalla casi completa (`min-h-[82svh]` / `md:min-h-[86svh]`) con `data-theme="dark"` (invierte Navbar y barra de progreso), `id="contacto"` y `aria-labelledby` al `h2` «¿Hablamos?». Titular monumental con `CurvedArrow` animada al hover; email `mailto:` con botón «Copiar email»; ficha `dl` con ubicación y teléfono (`tel:`); lista de redes desde `siteConfig.contact` (LinkedIn y Behance nulos se omiten; solo Instagram visible) con `target="_blank"`, `rel="noopener noreferrer"` y aviso para lectores de pantalla; pie con crédito y enlace «Volver arriba».
- **Copia de email y toast:** `navigator.clipboard.writeText` como ruta principal y fallback con `<textarea>` temporal + `document.execCommand('copy')` que restaura el foco en el botón. Toast monocromático propio con `AnimatePresence` dentro de una región `role="status"` + `aria-live="polite"` + `aria-atomic="true"` siempre montada, con autocultado a los 3,2 s, reinicio en clics repetidos y respeto a `prefers-reduced-motion`.
- **Integración:** `App.tsx` retira el bloque de contacto provisional y monta `<Footer />` tras `</main>`; el pie se oculta en impresión (`data-print-hide`).
- **Validación (CDP/Chromium headless):**
  - `pnpm run typecheck`, `pnpm run lint` y `pnpm run build` en verde.
  - Sin scroll horizontal ni elementos desbordados en 320, 360, 375, 414, 768, 1024, 1280, 1440 y 1920px, recorriendo la página completa con el footer incluido.
  - Contraste WCAG AAA: mínimo 8,33:1 en los 15 textos visibles del footer (objetivo ≥ 7:1 en texto normal).
  - Navegación: el enlace «Contacto» del navbar y el del `IndexOverlay` aterrizan con el footer a 64px y el header invertido a `dark`; «Volver arriba» regresa a `#inicio` con el header en `light`; el enlace profundo `/#contacto` también aterriza a 64px en oscuro.
  - Copia: ruta principal con Clipboard API (sin tocar `execCommand`), fallback sin `navigator.clipboard`, `writeText` rechazado → fallback, fallo total → toast de error, lectura real del portapapeles con el email; el toast se anuncia, desaparece a los 3,2 s, reinicia su temporizador con clics repetidos y el botón recupera «Copiar email».
  - Semántica: `footer` fuera de `main`, un único `h1`, un único `#contacto`, `aria-labelledby` correcto, Instagram con `rel="noopener noreferrer"`.
  - `@media print`: footer y toast ocultos, CV visible.
  - CLS = 0 en carga + scroll y tras copiar con clic real; toast visible, centrado y dentro del viewport; consola sin errores ni advertencias.
- **Siguiente hito:** Fase 6 — pulido visual, rendimiento multimedia, accesibilidad, print, assets en alta resolución, despliegue y resolución de los `TODO(confirmar)`.

### 31/12/2026 — Fase 6 completada (rama `ai-changes`)

- **Auditoría inicial (axe-core 4.10.2 + CDP, sin añadir dependencias):**
  - Página principal (1440 y 390): 0 violaciones.
  - `IndexOverlay` abierto: 1 violación `landmark-unique` (dos `<nav>` con la misma etiqueta «Índice de contenidos») y `aria-valid-attr-value` dudoso por `aria-controls` cuando el overlay no está montado.
  - `ProjectModal` abierto: 3 violaciones (`landmark-no-duplicate-banner` y `landmark-unique` por el `<header>` interno del diálogo; `scrollable-region-focusable` en la ficha lateral con scroll propio).
- **Correcciones de accesibilidad (commits `0f3e385`, `96c3acf`, `784dacc`, `5cc062a`, `fdca1f3`, `9d0c76a`):**
  - Nueva etiqueta `ui.indexOverlayNav` («Navegación del índice») en `UiLabels`/`siteConfig.ui`, usada por el `<nav>` de `IndexOverlay`; su botón de cierre amplía área táctil (`py-1`).
  - `ProjectModal`: cabecera propia del diálogo como `<div>` (sin duplicar el banner de la página); ficha lateral con `tabIndex={0}`, `aria-label={ui.projectDetails}` («Ficha de la obra») y `role` implícito de región; escenario con marco `aspect-ratio` y `decoding="async"` en las dos imágenes `motion.img` (incluido el zoom). Nueva etiqueta `ui.projectDetails`.
  - `Navbar`: `aria-controls` solo cuando el overlay está abierto; enlaces con `px-1.5 py-1` y controles con `py-1` para garantizar áreas táctiles ≥ 24×24 px; `Footer`: enlace «Volver arriba» con `py-1`.
- **QA de flujo completo (CDP/Chromium headless, build de producción en `pnpm run preview`, 375×812, 768×1024, 1280×720, 1440×900 y 1920×1080) — 0 fallos:**
  - Sin overflow horizontal ni scroll lateral en los 5 viewports.
  - `IndexOverlay`: abre con `role="dialog"`, foco dentro, `aria-expanded`/`aria-controls` correctos, `ESC` cierra y devuelve el foco; el enlace `#cv` aterriza a 64px; en `lg+` el enlace «Proyectos» del navbar también aterriza a 64px.
  - Inversión del `Navbar`: `dark` (fondo negro, texto blanco) al colocar una banda oscura bajo la línea de sondeo de 72px; coherencia en el footer según su posición y vuelta a `light` arriba.
  - Filtros de software: `Gráfico` → 3 (Photoshop, Illustrator, CorelDRAW), `CAD & 3D` → 5, `Todos` → 8; `aria-pressed` correcto y botones ≥ 24×24 px.
  - `ProjectModal`: BMO abre en `02 / 09`, `ArrowRight` → `03 / 09`, zoom sincronizado (`03 / 09` → `04 / 09`), `ESC` sale del zoom sin cerrar, segundo `ESC` cierra y devuelve el foco al disparador; ficha lateral enfocable/etiquetada y sin `<header>` interno.
  - Copia de email: ruta Clipboard API escribe `miguel90es@gmail.com`, toast «Email copiado» y botón actualizado.
  - `@media print`: header, footer y barra de filtros ocultos; CV visible.
  - Consola sin errores ni advertencias en el flujo completo.
- **Auditoría de cierre (mismo build):**
  - Axe-core: 0 violaciones en página principal (1440 y 390), `IndexOverlay`, `ProjectModal` y zoom. Único `incomplete` revisado manualmente: `aria-controls="index-overlay"` apunta al `id="index-overlay"` que existe mientras el overlay está montado.
  - Contraste: 219 textos visibles, 0 fallos AA/AAA, mínimo 7,81:1.
  - DOM: 32 imágenes (todas `lazy` + `async` + proporción reservada, 0 sin `alt`), 0 ids duplicados, 0 botones/enlaces sin nombre accesible, 0 colores no grises, 0 `border-radius`/`box-shadow`, 0 TODO/placeholders visibles, targets < 24px solo el skip link oculto.
  - CLS 0 en los 5 viewports y 0 al abrir el modal BMO en frío (390px, red lenta, caché desactivada; el fallo de 0,083 detectado antes se corrigió con el marco de proporción del escenario).
  - Capturas revisadas del modal BMO a 1440×900 y 390×844: imagen `object-contain` centrada y marco estable.
- **Pendientes externos (no bloquean el desarrollo):** assets finales en alta resolución (WebP/AVIF 1800–2400px para el lightbox), confirmación de `TODO(confirmar)` (ortografía de colaboradoras, años/software, LinkedIn/Behance, `cvPdfUrl`, `og:url`/`og:image`) y despliegue desde `dist/` con las credenciales del autor.
