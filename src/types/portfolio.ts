/**
 * Modelo de datos del portafolio — Miguel José Bermúdez Vendoiro.
 *
 * Todos los componentes consumen estos tipos a través de `src/data/portfolioData.ts`
 * (única fuente de verdad). Ningún texto de contenido debe vivir en los componentes.
 */

/* -------------------------------------------------------------------------- */
/*  Configuración del sitio y contacto                                         */
/* -------------------------------------------------------------------------- */

export interface NavItem {
  label: string
  href: `#${string}`
}

export interface SocialLink {
  label: string
  url: string
  handle?: string
}

export interface ContactInfo {
  email: string | null
  phone: string | null
  location: string
  linkedin: SocialLink | null
  behance: SocialLink | null
  instagram: SocialLink | null
}

export interface SeoConfig {
  title: string
  description: string
}

/** Microcopy de interfaz reutilizable (accesibilidad, navegación y acciones). */
export interface UiLabels {
  skipToContent: string
  primaryNav: string
  indexNav: string
  /** Etiqueta accesible de la navegación del overlay de índice (distinta de la sección «Índice»). */
  indexOverlayNav: string
  indexLabel: string
  openIndex: string
  closeIndex: string
  cvPdf: string
  /** Descarga directa del CV cuando existe `cvPdfUrl`. */
  downloadCv: string
  /** Etiqueta visible del botón de impresión del CV. */
  printCvLabel: string
  /** Descripción del botón de CV cuando aún no existe PDF y se ofrece imprimir/guardar. */
  printCv: string
  /** Etiqueta accesible del grupo de filtros de software. */
  softwareFilterLabel: string
  brandHome: string
  /** Etiqueta accesible del grupo de filtros de disciplinas. */
  disciplineFilterLabel: string
  /** Opción «Todas» de la barra de filtros de disciplinas. */
  disciplineFilterAll: string
  /** Disparador visible de inspección de una obra. */
  inspectWork: string
  /** Etiqueta accesible del botón de cierre del caso de estudio. */
  closeProject: string
  previousImage: string
  nextImage: string
  zoomIn: string
  zoomOut: string
  /** Rótulos de la ficha técnica de una obra. */
  projectDiscipline: string
  projectCollaboration: string
  projectYear: string
  projectSoftware: string
  projectRole: string
  /** Etiqueta accesible de la tira de miniaturas del caso de estudio. */
  galleryLabel: string
  /** Etiqueta accesible de la ficha lateral (con scroll propio) del caso de estudio. */
  projectDetails: string
  /** Estado visible de una ranura reservada para material futuro. */
  futureSlotStatus: string
  /** Acción de copia del email de contacto en el footer. */
  copyEmail: string
  /** Confirmación (botón y toast) tras copiar el email. */
  emailCopied: string
  /** Aviso (toast) cuando el portapapeles no está disponible. */
  copyEmailError: string
  /** Etiqueta accesible del grupo de redes sociales del footer. */
  socialNavLabel: string
  /** Enlace de regreso al inicio desde el footer. */
  backToTop: string
  /** Aviso para lectores de pantalla en enlaces externos. */
  opensInNewTab: string
}

export interface SiteConfig {
  /** Marca corta que aparece en el Navbar y el Footer. */
  brand: string
  /** Nombre completo del autor. */
  name: string
  /** Nombre corto para textos auxiliares. */
  shortName: string
  /** Titulación tal y como se muestra en portada. */
  role: string
  /** Nombre oficial del grado. */
  degree: string
  university: string
  /** Titular monumental de la portada. */
  heroTitle: string
  /** Estado del Trabajo de Fin de Grado. */
  tfgStatus: string
  /** URL pública del CV en PDF. `null` oculta la descarga hasta que exista el archivo. */
  cvPdfUrl: string | null
  contact: ContactInfo
  seo: SeoConfig
  ui: UiLabels
  navItems: NavItem[]
}

/* -------------------------------------------------------------------------- */
/*  Disciplinas                                                                */
/* -------------------------------------------------------------------------- */

export type DisciplineId = '3d' | 'product' | 'graphic'

/** Valor de la barra de filtrado rápido: una disciplina o el catálogo completo. */
export type DisciplineFilterValue = DisciplineId | 'all'

export interface Discipline {
  id: DisciplineId
  /** Número editorial: '01' | '02' | '03'. */
  number: string
  /** Etiqueta corta para filtros y chips: '3D' | 'Producto' | 'Gráfico'. */
  filterLabel: string
  title: string
  subtitle: string
  description: string
  /** `id` HTML de la sección (sin '#'). */
  anchorId: string
  /** Imagen de vista previa para el índice interactivo. */
  previewImage: string
  /** Proporción nativa de la vista previa como CSS `aspect-ratio`, p. ej. '421 / 318'. */
  previewAspect: string
}

/* -------------------------------------------------------------------------- */
/*  Currículum                                                                 */
/* -------------------------------------------------------------------------- */

export type SoftwareCategory = 'all' | 'cad-3d' | 'graphic'

/** Categorías reales de un software (excluye el filtro "Todos"). */
export type SoftwareGroup = Exclude<SoftwareCategory, 'all'>

export interface SoftwareCategoryFilter {
  id: SoftwareCategory
  label: string
}

export interface SoftwareItem {
  id: string
  name: string
  category: SoftwareGroup
  /** URL del SVG monocromático (viewBox 48×48, trazo `currentColor`). */
  iconSrc: string
}

export interface EducationEntry {
  id: string
  /** Periodo tal y como se muestra: '2022 — 2027'. */
  period: string
  degree: string
  institution: string
  location?: string
  grade?: string
  distinctions?: string[]
  status?: 'completed' | 'in-progress'
}

export interface ExperienceEntry {
  id: string
  period: string
  company: string
  role: string
  location?: string
  description?: string
  current?: boolean
}

export interface LanguageEntry {
  id: string
  language: string
  level: string
  institution?: string
}

export interface CourseEntry {
  id: string
  title: string
  provider: string
  type: 'course' | 'event'
  year?: string
}

export interface SkillGroup {
  id: string
  title: string
  skills: string[]
}

/** Títulos editoriales del CV (microcopy de contenido, no de interfaz). */
export interface ResumeHeadings {
  title: string
  education: string
  experience: string
  software: string
  languages: string
  courses: string
  skills: string
  gradeLabel: string
}

export interface ResumeData {
  headings: ResumeHeadings
  education: EducationEntry[]
  experience: ExperienceEntry[]
  softwareFilters: SoftwareCategoryFilter[]
  software: SoftwareItem[]
  languages: LanguageEntry[]
  courses: CourseEntry[]
  skillGroups: SkillGroup[]
}

/* -------------------------------------------------------------------------- */
/*  Sección "Hola!"                                                            */
/* -------------------------------------------------------------------------- */

export interface AboutHighlight {
  label: string
  value: string
}

export interface AboutContent {
  heading: string
  paragraphs: string[]
  portrait: ProjectMedia
  highlights: AboutHighlight[]
}

/* -------------------------------------------------------------------------- */
/*  Obras                                                                      */
/* -------------------------------------------------------------------------- */

export type MediaKind = 'render' | 'poster' | 'logo' | 'sketch' | 'cad' | 'photo'

export interface ProjectMedia {
  id: string
  /** URL importada del asset (Vite) o ruta pública. */
  src: string
  /** Texto alternativo descriptivo y accesible. */
  alt: string
  caption?: string
  /** Proporción nativa como CSS `aspect-ratio`, p. ej. '237 / 319'. */
  aspectRatio?: string
  kind: MediaKind
  /** Etiqueta editorial cuando el asset es provisional y aún no es la obra final. */
  placeholderLabel?: string
}

/** Ranura reservada para material futuro (bocetos, planos, visor 3D, TFG…). */
export interface ProjectFutureSlot {
  id: string
  title: string
  description: string
  kind?: MediaKind
  aspectRatio?: string
  status: 'planned' | 'available'
}

export interface Project {
  id: string
  slug: string
  disciplineId: DisciplineId
  title: string
  subtitle?: string
  /** Rol o aportación del autor dentro del proyecto. */
  role: string
  collaborators?: string[]
  year?: string
  software?: string[]
  description: string
  credits?: string
  /** Marca las obras protagonistas de su disciplina. */
  featured?: boolean
  /** Primera imagen = portada / miniatura de la obra. */
  gallery: ProjectMedia[]
  futureSlots?: ProjectFutureSlot[]
  /**
   * Nota interna de revisión (no debe renderizarse en producción).
   * Sirve para dejar constancia de datos pendientes de confirmar con el autor.
   */
  reviewNote?: string
}

/**
 * Textos editoriales del showcase de producto (BMO como pieza protagonista).
 * El proyecto protagonista se referencia por `id` para no duplicar contenido.
 */
export interface ProductShowcaseContent {
  /** `id` del proyecto que abre el capítulo de producto. */
  featuredProjectId: string
  eyebrow: string
  processTitle: string
  processDescription: string
  futureSlotsTitle: string
  futureSlotsDescription: string
  moreProjectsEyebrow: string
  moreProjectsTitle: string
  moreProjectsDescription: string
}

/**
 * Textos editoriales del footer de contacto. El email, el teléfono, la
 * ubicación y las redes se leen de `siteConfig.contact`; los enlaces nulos se
 * omiten limpiamente.
 */
export interface FooterContent {
  eyebrow: string
  heading: string
  description: string
  /** Rótulo del bloque de email. */
  emailLabel: string
  /** Rótulos de la ficha de contacto. */
  locationLabel: string
  phoneLabel: string
  /** Rótulo del grupo de enlaces externos. */
  socialLabel: string
  /** Línea de crédito y copyright: «© 2026 Miguel José Bermúdez Vendoiro». */
  credit: string
}
