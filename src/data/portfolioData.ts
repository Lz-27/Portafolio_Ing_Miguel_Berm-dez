/**
 * Fuente única de verdad del portafolio.
 *
 * Todo el contenido editorial (textos, CV, disciplinas, obras, créditos y assets)
 * vive aquí. Los componentes solo consumen estos datos; para añadir una obra nueva
 * basta con incorporar un objeto al array `projects`.
 *
 * Los comentarios `TODO(confirmar)` señalan datos que el autor debe validar antes
 * de publicar (ver checklist en PLAN_DE_DESARROLLO.md §6).
 */

import type {
  AboutContent,
  Discipline,
  DisciplineId,
  FooterContent,
  ProductShowcaseContent,
  Project,
  ResumeData,
  SiteConfig,
} from '../types/portfolio'

/* -------------------------------------------------------------------------- */
/*  Assets — imágenes de perfil, obras y láminas de referencia                 */
/* -------------------------------------------------------------------------- */

import retratoMiguel from '../assets/images/perfil/retrato-miguel.jpg'

import composicionImagen from '../assets/images/3d/composicion-de-la-imagen.jpg'
import entornoArquitectonico from '../assets/images/3d/entorno-arquitectonico.jpg'
import renderProductoCafetera1 from '../assets/images/3d/render-producto-cafetera-1.jpg'
import renderProductoCafetera2 from '../assets/images/3d/render-producto-cafetera-2.jpg'
import renderProductoFagor from '../assets/images/3d/render-producto-fagor.jpg'

import bmoLogo from '../assets/images/producto/bmo-logo.jpg'
import bmoRenderPrincipal from '../assets/images/producto/bmo-render-principal.jpg'
import bmoBocetos from '../assets/images/producto/bmo-bocetos.jpg'
import bmoCadMecanismo from '../assets/images/producto/bmo-cad-mecanismo.jpg'
import bmoCadConjunto from '../assets/images/producto/bmo-cad-conjunto.jpg'
import bmoRenderFuncionamiento from '../assets/images/producto/bmo-render-funcionamiento.jpg'
import bmoRenderDespiece from '../assets/images/producto/bmo-render-despiece.jpg'
import bmoPrototipo1 from '../assets/images/producto/bmo-prototipo-1.jpg'
import bmoPrototipo2 from '../assets/images/producto/bmo-prototipo-2.jpg'
import hw550RenderPrincipal from '../assets/images/producto/hw550-render-principal.jpg'
import hw550Uso from '../assets/images/producto/hw550-uso.jpg'
import hw550VistaFrontal from '../assets/images/producto/hw550-vista-frontal.jpg'
import hw550VistaLateral from '../assets/images/producto/hw550-vista-lateral.jpg'

import laZowi from '../assets/images/grafico/la-zowi.jpg'
import sinCarne from '../assets/images/grafico/sin-carne.jpg'
import quieroDecirte from '../assets/images/grafico/quiero-decirte.jpg'
import dePlastilina from '../assets/images/grafico/de-plastilina.jpg'
import elPanuelo from '../assets/images/grafico/el-panuelo.jpg'
import lauraDalmauSteps from '../assets/images/grafico/laura-dalmau-steps.jpg'
import joseBallesterosWorkshop from '../assets/images/grafico/jose-ballesteros-workshop.jpg'
import logoMb from '../assets/images/grafico/logo-mb.png'
import logoCyca from '../assets/images/grafico/logo-cyca.png'

/* -------------------------------------------------------------------------- */
/*  Assets — iconos monocromáticos de software (viewBox 48×48, currentColor)   */
/* -------------------------------------------------------------------------- */

import iconSolidWorks from '../assets/logos/solidworks.svg'
import iconRhinoceros from '../assets/logos/rhinoceros-3d.svg'
import iconCatia from '../assets/logos/catia.svg'
import iconInventor from '../assets/logos/autodesk-inventor.svg'
import iconAutoCad from '../assets/logos/autodesk-autocad.svg'
import iconPhotoshop from '../assets/logos/adobe-photoshop.svg'
import iconIllustrator from '../assets/logos/adobe-illustrator.svg'
import iconCorelDraw from '../assets/logos/coreldraw.svg'

/* -------------------------------------------------------------------------- */
/*  Configuración del sitio                                                    */
/* -------------------------------------------------------------------------- */

export const siteConfig: SiteConfig = {
  brand: 'MBV.',
  name: 'Miguel José Bermúdez Vendoiro',
  shortName: 'Miguel Bermúdez',
  role: 'Ingeniero en Diseño Industrial y Desarrollo del Producto',
  degree: 'Ingeniería en Diseño Industrial y Desarrollo del Producto',
  university: 'Universidad de Sevilla',
  heroTitle: 'Portafolio',
  tfgStatus: 'TFG pendiente de entrega',
  // TODO(confirmar): cuando exista `public/cv-miguel-bermudez.pdf`, asignar '/cv-miguel-bermudez.pdf'.
  cvPdfUrl: null,
  contact: {
    email: 'miguel90es@gmail.com',
    phone: '620 956 175',
    location: 'Sevilla / Cádiz, España',
    // TODO(confirmar): añadir la URL de LinkedIn si se desea mostrar en el footer.
    linkedin: null,
    // TODO(confirmar): añadir la URL de Behance si se desea mostrar en el footer.
    behance: null,
    instagram: {
      label: 'Instagram',
      url: 'https://www.instagram.com/miguelbdez.ph/',
      handle: '@miguelbdez.ph',
    },
  },
  seo: {
    title: 'Miguel José Bermúdez — Portafolio de Diseño Industrial',
    description:
      'Portafolio de Miguel José Bermúdez Vendoiro, Ingeniero en Diseño Industrial y Desarrollo del Producto por la Universidad de Sevilla: modelado y renderizado 3D, diseño de producto y diseño gráfico.',
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    primaryNav: 'Navegación principal',
    indexNav: 'Índice de contenidos',
    indexOverlayNav: 'Navegación del índice',
    indexLabel: 'Índice',
    openIndex: 'Abrir índice',
    closeIndex: 'Cerrar índice',
    cvPdf: 'CV PDF',
    downloadCv: 'Descargar CV PDF',
    printCvLabel: 'Imprimir CV',
    printCv: 'Imprimir o guardar el CV como PDF',
    softwareFilterLabel: 'Filtrar software por categoría',
    brandHome: 'Volver al inicio',
    disciplineFilterLabel: 'Filtrar obras por disciplina',
    disciplineFilterAll: 'Todas',
    inspectWork: 'Inspeccionar',
    closeProject: 'Cerrar',
    previousImage: 'Imagen anterior',
    nextImage: 'Imagen siguiente',
    zoomIn: 'Ampliar',
    zoomOut: 'Reducir',
    projectDiscipline: 'Disciplina',
    projectCollaboration: 'Colaboración',
    projectYear: 'Año',
    projectSoftware: 'Software',
    projectRole: 'Rol',
    galleryLabel: 'Miniaturas de la obra',
    projectDetails: 'Ficha de la obra',
    futureSlotStatus: 'En preparación',
    copyEmail: 'Copiar email',
    emailCopied: 'Email copiado',
    copyEmailError: 'No se pudo copiar. Selecciona el email manualmente.',
    socialNavLabel: 'Redes sociales',
    backToTop: 'Volver arriba',
    opensInNewTab: 'Se abre en una pestaña nueva',
  },
  navItems: [
    { label: 'Sobre mí', href: '#hola' },
    { label: 'CV', href: '#cv' },
    { label: 'Proyectos', href: '#indice' },
    { label: 'Contacto', href: '#contacto' },
  ],
}

/* -------------------------------------------------------------------------- */
/*  Sección "Hola!" — texto íntegro de las láminas originales                 */
/* -------------------------------------------------------------------------- */

export const aboutContent: AboutContent = {
  heading: 'Hola!',
  paragraphs: [
    'Soy Miguel Bermúdez, tengo 23 años y soy estudiante de último curso del Grado de Ingeniería en Diseño Industrial y Desarrollo del Producto en la Universidad de Sevilla, a falta de completar mis estudios con la entrega del Trabajo de Fin de Grado.',
    'Me considero un apasionado de la estética y las artes visuales en todas sus formas, aunque también siento un gran interés por la tecnología y la ciencia. Esta dualidad fue la que me llevó a emprender mi camino en el diseño industrial.',
    'Entre mis pasiones también se encuentran la fotografía, la danza y la música.',
    'Destaco por mi capacidad creativa, mi actitud proactiva y mi facilidad para aprender, así como mis habilidades comunicativas, de liderazgo y de trabajo en equipo.',
    'En mis proyectos busco aunar estética, comunicación y funcionalidad, procurando hallar soluciones equilibradas e ideas innovadoras para crear proyectos de valor.',
  ],
  portrait: {
    id: 'retrato-miguel',
    src: retratoMiguel,
    alt: 'Retrato de Miguel Bermúdez sonriendo, con camiseta negra sobre fondo blanco.',
    caption: 'Miguel José Bermúdez Vendoiro',
    aspectRatio: '274 / 335',
    kind: 'photo',
  },
  highlights: [
    { label: 'Ubicación', value: siteConfig.contact.location },
    { label: 'Formación', value: `${siteConfig.degree} · ${siteConfig.university}` },
    { label: 'TFG', value: siteConfig.tfgStatus },
    { label: 'Prácticas', value: 'DIACO Muebles A Medida · 2026' },
  ],
}

/* -------------------------------------------------------------------------- */
/*  Currículum — datos exactos de la lámina CV                                 */
/* -------------------------------------------------------------------------- */

export const resume: ResumeData = {
  headings: {
    title: 'Currículum',
    education: 'Educación',
    experience: 'Experiencia laboral',
    software: 'Software',
    languages: 'Idiomas',
    courses: 'Cursos',
    skills: 'Habilidades',
    gradeLabel: 'Nota media',
  },
  education: [
    {
      id: 'edu-grado',
      period: '2022 — 2027',
      degree: 'Ingeniería en Diseño Industrial y Desarrollo del Producto',
      institution: 'Universidad de Sevilla',
      location: 'Sevilla',
      grade: '7,73',
      distinctions: [
        'Matrícula de Honor en Informática',
        'Beca de colaboración en el departamento de Ingeniería del Diseño durante el curso 2026/2027',
      ],
      status: 'in-progress',
    },
    {
      id: 'edu-bachillerato',
      period: '2019 — 2021',
      degree: 'Bachillerato de Ciencias y Tecnología',
      institution: 'IES Cornelio Balbo, Cádiz',
      location: 'Cádiz',
      grade: '9,76',
      status: 'completed',
    },
    {
      id: 'edu-conservatorio',
      period: '2012 — 2018',
      degree: 'Enseñanzas Profesionales de Piano',
      institution: 'Real Conservatorio Profesional de Música "Manuel de Falla"',
      status: 'completed',
    },
  ],
  experience: [
    {
      id: 'exp-diaco',
      period: '2026',
      company: 'DIACO Muebles A Medida',
      role: 'Contrato de prácticas',
      current: true,
    },
  ],
  softwareFilters: [
    { id: 'all', label: 'Todos' },
    { id: 'cad-3d', label: 'CAD & 3D' },
    { id: 'graphic', label: 'Gráfico' },
  ],
  software: [
    { id: 'solidworks', name: 'SolidWorks', category: 'cad-3d', iconSrc: iconSolidWorks },
    { id: 'rhinoceros-3d', name: 'Rhinoceros 3D', category: 'cad-3d', iconSrc: iconRhinoceros },
    { id: 'catia', name: 'CATIA', category: 'cad-3d', iconSrc: iconCatia },
    {
      id: 'autodesk-inventor',
      name: 'Autodesk Inventor',
      category: 'cad-3d',
      iconSrc: iconInventor,
    },
    {
      id: 'autodesk-autocad',
      name: 'Autodesk AutoCAD',
      category: 'cad-3d',
      iconSrc: iconAutoCad,
    },
    {
      id: 'adobe-photoshop',
      name: 'Adobe Photoshop',
      category: 'graphic',
      iconSrc: iconPhotoshop,
    },
    {
      id: 'adobe-illustrator',
      name: 'Adobe Illustrator',
      category: 'graphic',
      iconSrc: iconIllustrator,
    },
    { id: 'coreldraw', name: 'CorelDRAW', category: 'graphic', iconSrc: iconCorelDraw },
  ],
  languages: [
    { id: 'lang-espanol', language: 'Español', level: 'Nativo' },
    { id: 'lang-ingles', language: 'Inglés', level: 'B2 (Cambridge)' },
  ],
  courses: [
    {
      id: 'curso-domestika-photoshop',
      title: 'Adobe Photoshop',
      provider: 'Domestika',
      type: 'course',
    },
    {
      id: 'curso-domestika-lightroom',
      title: 'Adobe Lightroom Classic',
      provider: 'Domestika',
      type: 'course',
    },
    {
      id: 'curso-domestika-premiere',
      title: 'Adobe Premiere Pro',
      provider: 'Domestika',
      type: 'course',
    },
    {
      id: 'curso-domestika-illustrator',
      title: 'Adobe Illustrator',
      provider: 'Domestika',
      type: 'course',
    },
    {
      id: 'evento-offf-sevilla',
      title: 'Positioning Seville: 2029 and Beyond',
      provider: 'OFFF Sevilla',
      type: 'event',
    },
  ],
  skillGroups: [
    {
      id: 'skills-diseno',
      title: 'Diseño',
      skills: [
        'Análisis de tendencias',
        'Ideación conceptual',
        'Visión espacial',
        'Selección de materiales',
        'Validación funcional',
        'Prototipado',
      ],
    },
    {
      id: 'skills-personales',
      title: 'Personales',
      skills: [
        'Actitud proactiva',
        'Liderazgo',
        'Creatividad',
        'Habilidades comunicativas',
        'Trabajo en equipo',
        'Organización',
      ],
    },
  ],
}

/* -------------------------------------------------------------------------- */
/*  Disciplinas — 01 / 02 / 03                                                 */
/* -------------------------------------------------------------------------- */

export const disciplines: Discipline[] = [
  {
    id: '3d',
    number: '01',
    filterLabel: '3D',
    title: 'Modelado y Renderizado 3D',
    subtitle: 'Visualización, espacio y materia',
    description:
      'Piezas de modelado y renderizado 3D donde la luz, los materiales y la composición construyen la imagen.',
    anchorId: 'modelado-3d',
    previewImage: entornoArquitectonico,
    previewAspect: '421 / 318',
  },
  {
    id: 'product',
    number: '02',
    filterLabel: 'Producto',
    title: 'Diseño de Producto',
    subtitle: 'Objetos, función y fabricación',
    description:
      'Desarrollo de producto: del concepto y el boceto a la definición formal, técnica y de presentación.',
    anchorId: 'diseno-producto',
    previewImage: bmoRenderPrincipal,
    previewAspect: '378 / 401',
  },
  {
    id: 'graphic',
    number: '03',
    filterLabel: 'Gráfico',
    title: 'Diseño Gráfico',
    subtitle: 'Carteles de eventos y vídeos musicales',
    description:
      'Diseño gráfico aplicado a la música y la cultura visual: cartelería, portadas, tipografía y color.',
    anchorId: 'diseno-grafico',
    previewImage: laZowi,
    previewAspect: '232 / 289',
  },
]

/* -------------------------------------------------------------------------- */
/*  Capítulo 02 — Showcase de producto (BMO protagonista + ranuras futuras)    */
/* -------------------------------------------------------------------------- */

export const productShowcase: ProductShowcaseContent = {
  featuredProjectId: 'bmo-sacapuntas-electrico',
  eyebrow: 'Proyecto destacado',
  processTitle: 'Del concepto al prototipo',
  processDescription:
    'Bocetos, modelado CAD, renders de funcionamiento y prototipado físico: el proceso completo del proyecto en orden de desarrollo.',
  futureSlotsTitle: 'Ranuras en preparación',
  futureSlotsDescription:
    'Documentación ampliada del proyecto que se incorporará próximamente a este caso de estudio.',
  moreProjectsEyebrow: 'TFG y nuevos desarrollos',
  moreProjectsTitle: 'Más proyectos de producto',
  moreProjectsDescription:
    'Otros desarrollos de producto y el espacio reservado para el Trabajo de Fin de Grado y futuras incorporaciones.',
}

/* -------------------------------------------------------------------------- */
/*  Footer — cierre de contacto                                                */
/* -------------------------------------------------------------------------- */

export const footerContent: FooterContent = {
  eyebrow: 'Contacto',
  heading: '¿Hablamos?',
  description:
    '¿Tienes un proyecto en mente, una colaboración o una oportunidad? Escríbeme y te respondo lo antes posible.',
  emailLabel: 'Email',
  locationLabel: 'Ubicación',
  phoneLabel: 'Teléfono',
  socialLabel: 'Redes',
  // TODO(confirmar): actualizar el año del crédito cuando cambie el ejercicio.
  credit: '© 2026 Miguel José Bermúdez Vendoiro',
}

/* -------------------------------------------------------------------------- */
/*  Obras — catálogo completo (la primera imagen de cada galería es portada)  */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  /* ------------------------------ 01 · 3D ------------------------------- */
  {
    id: 'composicion-de-la-imagen',
    slug: 'composicion-de-la-imagen',
    disciplineId: '3d',
    title: 'Composición de la imagen',
    subtitle: 'Naturaleza muerta digital: frasco de ámbar y tuercas hexagonales',
    role: 'Modelado, materiales, iluminación y renderizado',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Estudio de composición y renderizado 3D alrededor de un frasco de ámbar, tuercas hexagonales y una paleta de azul cobalto. El proyecto trabaja la puesta en escena, la respuesta de los materiales y el equilibrio entre el peso del primer plano y el vacío de la escena.',
    featured: true,
    gallery: [
      {
        id: 'composicion-render',
        src: composicionImagen,
        alt: 'Render 3D de un frasco de ámbar inclinado junto a varias tuercas hexagonales metálicas sobre una superficie azul.',
        caption: 'Composición de la imagen — render 3D',
        aspectRatio: '237 / 319',
        kind: 'render',
      },
    ],
    reviewNote: 'Pendiente de confirmar con el autor: año, software y memoria definitiva.',
  },
  {
    id: 'entorno-arquitectonico',
    slug: 'entorno-arquitectonico',
    disciplineId: '3d',
    title: 'Entorno arquitectónico',
    subtitle: 'Pabellón blanco sobre lámina de agua',
    role: 'Modelado del entorno, materiales, iluminación y renderizado',
    // TODO(confirmar): ortografía exacta de los apellidos (en las láminas figura «Clara Rodrigo Penis»).
    collaborators: ['Clara Rodrigo Penis'],
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Proyecto de visualización arquitectónica desarrollado en colaboración: un pabellón de cubierta ondulada en blanco se posa sobre una lámina de agua que refleja su geometría, integrado en un paisaje de colinas y vegetación.',
    featured: true,
    gallery: [
      {
        id: 'entorno-render',
        src: entornoArquitectonico,
        alt: 'Render 3D de un pabellón blanco de cubierta ondulada sobre una lámina de agua reflectante, rodeado de vegetación y colinas.',
        caption: 'Entorno arquitectónico — render 3D',
        aspectRatio: '421 / 318',
        kind: 'render',
      },
    ],
    reviewNote:
      'Confirmar ortografía exacta de la colaboradora (en las láminas originales figura como «Clara Rodrigo Penis»); añadir año y software.',
  },
  {
    id: 'render-y-animacion-de-producto',
    slug: 'render-y-animacion-de-producto',
    disciplineId: '3d',
    title: 'Render y Animación de Producto',
    subtitle: 'Cafetera de diseño y comunicación de marca FAGOR',
    role: 'Modelado, materiales, iluminación, renderizado y animación',
    collaborators: ['Clara Rodrigo Penis'],
    // TODO(confirmar): añadir año, software y enlace a la animación si existe.
    description:
      'Ejercicio de render y animación de producto en torno a una cafetera de líneas orgánicas y acabado metálico. La pieza se presenta mediante dos bodegones —perfil y pareja de cafeteras— y una aplicación de marca FAGOR bajo el concepto «El café de siempre. El diseño de ahora».',
    featured: false,
    gallery: [
      {
        id: 'cafetera-perfil',
        src: renderProductoCafetera1,
        alt: 'Render 3D de una cafetera metálica de líneas orgánicas con asa y pomo dorados sobre fondo claro.',
        caption: 'Render de producto — perfil',
        aspectRatio: '218 / 270',
        kind: 'render',
      },
      {
        id: 'cafetera-pareja',
        src: renderProductoCafetera2,
        alt: 'Render 3D de dos cafeteras metálicas de líneas orgánicas, una de ellas con detalles dorados.',
        caption: 'Render de producto — pareja',
        aspectRatio: '225 / 276',
        kind: 'render',
      },
      {
        id: 'cafetera-fagor',
        src: renderProductoFagor,
        alt: 'Cartel de marca FAGOR con la cafetera metálica junto a una taza y el lema «El café de siempre. El diseño de ahora».',
        caption: 'Aplicación de marca — FAGOR',
        aspectRatio: '229 / 303',
        kind: 'render',
      },
    ],
    reviewNote:
      'Confirmar ortografía de la colaboradora, año, software y si existe una animación final para enlazar.',
  },

  /* --------------------------- 02 · Producto ---------------------------- */
  {
    id: 'bmo-sacapuntas-electrico',
    slug: 'bmo-sacapuntas-electrico',
    disciplineId: 'product',
    title: 'BMO — Sacapuntas eléctrico',
    subtitle: 'Diseño de producto y prototipado · Taller de Maquetas y Prototipos',
    role: 'Diseño de producto, modelado CAD, renderizado y prototipado',
    collaborators: ['Pedro Romero López'],
    software: ['SolidWorks'],
    // TODO(confirmar): añadir año de realización.
    description:
      'Este proyecto consiste en el diseño y elaboración de un sacapuntas eléctrico, como eje principal de la asignatura «Taller de Maquetas y Prototipos», y cuyo objetivo fue aplicar los conocimientos de modelado 3D, diseño y mecanismos básicos en la construcción de un prototipo, combinando creatividad y funcionalidad en un mismo objeto.\n\nNuestro principal desafío fue adaptar un diseño de carácter creativo y estético a un funcionamiento real, logrando que la maqueta mantenga la identidad del personaje sin perder su utilidad como objeto eléctrico.\n\nPara ello, modelamos el mecanismo completo en SolidWorks y, partiendo de su diseño, modelamos el producto adaptándolo al mecanismo y buscando la solución más eficiente, para luego realizar un prototipo mediante impresión 3D.',
    credits:
      'Proyecto en colaboración con Pedro Romero López · Asignatura «Taller de Maquetas y Prototipos».',
    featured: true,
    gallery: [
      {
        id: 'bmo-logo',
        src: bmoLogo,
        alt: 'Logotipo pixelado multicolor de BMO en azul verdoso, rojo y amarillo sobre fondo blanco, con el texto «Sacapuntas eléctrico».',
        caption: 'Identidad visual — logotipo pixelado y descriptor',
        aspectRatio: '264 / 142',
        kind: 'logo',
      },
      {
        id: 'bmo-render-principal',
        src: bmoRenderPrincipal,
        alt: 'Render 3D del sacapuntas eléctrico BMO en color turquesa, con pantalla sonriente, botones de colores y patas.',
        caption: 'Render de estudio — BMO',
        aspectRatio: '378 / 401',
        kind: 'render',
      },
      {
        id: 'bmo-bocetos',
        src: bmoBocetos,
        alt: 'Lámina de bocetos en blanco sobre negro con vistas del mecanismo y alzados acotados del sacapuntas BMO.',
        caption: 'Desarrollo conceptual — bocetos y alzados acotados',
        aspectRatio: '238 / 312',
        kind: 'sketch',
      },
      {
        id: 'bmo-cad-mecanismo',
        src: bmoCadMecanismo,
        alt: 'Captura de SolidWorks del mecanismo del sacapuntas, con cuerpo cilíndrico amarillo, placa verde y cuchillas.',
        caption: 'Modelado CAD — mecanismo de cuchillas',
        aspectRatio: '211 / 279',
        kind: 'cad',
      },
      {
        id: 'bmo-cad-conjunto',
        src: bmoCadConjunto,
        alt: 'Captura de SolidWorks del conjunto del sacapuntas BMO seccionado, mostrando el mecanismo interior y el eje del manubrio.',
        caption: 'Modelado CAD — conjunto y interior del producto',
        aspectRatio: '191 / 290',
        kind: 'cad',
      },
      {
        id: 'bmo-render-funcionamiento',
        src: bmoRenderFuncionamiento,
        alt: 'Render 3D del sacapuntas BMO montado y cerrado sobre fondo blanco.',
        caption: 'Renderizado — BMO cerrado',
        aspectRatio: '240 / 274',
        kind: 'render',
      },
      {
        id: 'bmo-render-despiece',
        src: bmoRenderDespiece,
        alt: 'Render 3D del sacapuntas BMO despiezado, con la tapa abierta, el depósito y el mecanismo extraídos.',
        caption: 'Renderizado — despiece funcional',
        aspectRatio: '320 / 254',
        kind: 'render',
      },
      {
        id: 'bmo-prototipo-1',
        src: bmoPrototipo1,
        alt: 'Fotografía del prototipo físico de BMO impreso en 3D y pintado en verde turquesa, visto de frente.',
        caption: 'Prototipado — impresión 3D',
        aspectRatio: '259 / 344',
        kind: 'photo',
      },
      {
        id: 'bmo-prototipo-2',
        src: bmoPrototipo2,
        alt: 'Fotografía del prototipo físico de BMO impreso en 3D, visto en tres cuartos sobre fondo gris.',
        caption: 'Prototipado — impresión 3D',
        aspectRatio: '258 / 344',
        kind: 'photo',
      },
    ],
    futureSlots: [
      {
        id: 'bmo-planos-tecnicos',
        title: 'Planos técnicos acotados',
        description: 'Alzados, planta y sección del conjunto con cotas de fabricación.',
        kind: 'cad',
        aspectRatio: '4 / 3',
        status: 'planned',
      },
      {
        id: 'bmo-visor-3d',
        title: 'Visor 3D interactivo',
        description: 'Espacio reservado para un modelo 3D navegable del producto.',
        kind: 'render',
        aspectRatio: '16 / 9',
        status: 'planned',
      },
      {
        id: 'bmo-video-funcionamiento',
        title: 'Vídeo de funcionamiento',
        description: 'Demostración en vídeo del prototipo eléctrico en funcionamiento.',
        kind: 'render',
        aspectRatio: '16 / 9',
        status: 'planned',
      },
    ],
    reviewNote:
      'Añadir año de realización; confirmar si existe vídeo o memoria final para completar las ranuras futuras.',
  },
  {
    id: 'rediseno-hw550',
    slug: 'rediseno-hw550-hot-water-dispenser',
    disciplineId: 'product',
    title: 'Proyecto de rediseño: Caso HW 550 Hot Water Dispenser',
    subtitle: 'Rediseño de un dispensador de agua caliente',
    role: 'Rediseño de producto, definición de la interacción y renderizado',
    collaborators: ['Blanca Sanz López', 'Francisco Javier Vega Romero'],
    // TODO(confirmar): añadir año y software empleado.
    description:
      'El rediseño del dispensador de agua se plantea desde una mejora global de la experiencia de uso, buscando una interacción más intuitiva, cómoda y segura. Para ello, se simplifica el manejo de la interfaz, se agiliza la selección de los parámetros mediante programas preestablecidos y se incorporan nuevos elementos de control y seguridad. Asimismo, se adapta físicamente el producto a distintos tipos de recipientes y se mejora la comunicación con el usuario mediante señales luminosas, acústicas y visuales.',
    credits:
      'Proyecto en colaboración con Blanca Sanz López y Francisco Javier Vega Romero.',
    featured: true,
    gallery: [
      {
        id: 'hw550-render-principal',
        src: hw550RenderPrincipal,
        alt: 'Render 3D del rediseño del dispensador de agua caliente Caso HW 550 en negro, sirviendo agua caliente en un vaso de cristal.',
        caption: 'Render principal — HW 550',
        aspectRatio: '225 / 346',
        kind: 'render',
      },
      {
        id: 'hw550-uso',
        src: hw550Uso,
        alt: 'Render 3D del dispensador de agua caliente en perspectiva, con el vaso colocado bajo la boquilla.',
        caption: 'Vista de uso',
        aspectRatio: '233 / 187',
        kind: 'render',
      },
      {
        id: 'hw550-vista-frontal',
        src: hw550VistaFrontal,
        alt: 'Vista frontal del rediseño del dispensador de agua caliente en color negro.',
        caption: 'Vista frontal',
        aspectRatio: '111 / 89',
        kind: 'render',
      },
      {
        id: 'hw550-vista-lateral',
        src: hw550VistaLateral,
        alt: 'Vista lateral del rediseño del dispensador de agua caliente, con el depósito translúcido.',
        caption: 'Vista lateral',
        aspectRatio: '111 / 89',
        kind: 'render',
      },
    ],
    reviewNote:
      'Añadir año y software; valorar sustituir las vistas pequeñas por renders en alta resolución.',
  },

  /* ---------------------------- 03 · Gráfico ---------------------------- */
  {
    id: 'la-zowi',
    slug: 'la-zowi-la-reina-del-sur-tour',
    disciplineId: 'graphic',
    title: 'LA ZOWI — La Reina del Sur Tour',
    subtitle: 'Cartel de gira',
    role: 'Dirección de arte, diseño gráfico y composición tipográfica',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Cartel para la gira La Reina del Sur Tour de LA ZOWI. Una composición de alto contraste en verde ácido y negro, con tipografía pixelada, retrato en trama y una constelación de signos gráficos que traducen la energía del directo.',
    featured: true,
    gallery: [
      {
        id: 'lazowi-cartel',
        src: laZowi,
        alt: 'Cartel de LA ZOWI en verde ácido y negro con tipografía pixelada, retrato femenino y símbolos gráficos.',
        caption: 'Cartel — LA ZOWI, La Reina del Sur Tour',
        aspectRatio: '232 / 289',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar año, software y créditos del proyecto.',
  },
  {
    id: 'sin-carne',
    slug: 'sin-carne-starring-bad-gyal',
    disciplineId: 'graphic',
    title: '"SIN CARNÉ" — Starring Bad Gyal',
    subtitle: 'Cartel de videoclip musical',
    role: 'Diseño gráfico, composición y tratamiento de imagen',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Cartel para «Sin Carné» protagonizado por Bad Gyal. Un collage nocturno en negro y rojo fuego que combina retrato, escena de actuación y automóvil para construir una atmósfera cinematográfica.',
    gallery: [
      {
        id: 'sin-carne-cartel',
        src: sinCarne,
        alt: 'Cartel de «Sin Carné» protagonizado por Bad Gyal, con collage en tonos negros y rojos, una actuación en llamas y un coche deportivo.',
        caption: 'Cartel — "SIN CARNÉ" · Starring Bad Gyal',
        aspectRatio: '229 / 287',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar año, software y créditos del proyecto.',
  },
  {
    id: 'quiero-decirte',
    slug: 'quiero-decirte-abraham-mateo-ana-mena',
    disciplineId: 'graphic',
    title: '"Quiero Decirte" — Abraham Mateo y Ana Mena',
    subtitle: 'Cartel de videoclip musical',
    role: 'Diseño gráfico, composición y tratamiento de imagen',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Cartel para «Quiero Decirte», colaboración de Abraham Mateo y Ana Mena. Una pieza nocturna en azules y violetas con doble retrato, luces de escenario y una composición tipográfica de aire cinematográfico.',
    gallery: [
      {
        id: 'quiero-decirte-cartel',
        src: quieroDecirte,
        alt: 'Cartel de «Quiero Decirte» con Abraham Mateo y Ana Mena, doble retrato iluminado en azul y violeta y luces de escenario.',
        caption: 'Cartel — "Quiero Decirte" · Abraham Mateo y Ana Mena',
        aspectRatio: '219 / 287',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar año, software y créditos del proyecto.',
  },
  {
    id: 'de-plastilina',
    slug: 'de-plastilina-lola-indigo-pepe-y-vizio',
    disciplineId: 'graphic',
    title: 'de plastilina — Lola Índigo & Pepe y Vizio',
    subtitle: 'Portada de CD y cartel de videoclip',
    role: 'Dirección de arte, diseño gráfico y tratamiento de imagen',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Portada para «de plastilina», de Lola Índigo y Pepe y Vizio. Un paisaje onírico en azules y malvas, construido con texturas orgánicas y una tipografía manuscrita que se mimetiza con la escena.',
    gallery: [
      {
        id: 'de-plastilina-portada',
        src: dePlastilina,
        alt: 'Portada de «de plastilina» de Lola Índigo y Pepe y Vizio, con texturas azules y malvas y el título en tipografía manuscrita amarilla.',
        caption: 'Portada — "de plastilina" · Lola Índigo & Pepe y Vizio',
        aspectRatio: '336 / 331',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar año, software y créditos del proyecto.',
  },
  {
    id: 'el-panuelo',
    slug: 'el-panuelo-rosalia-romeo-santos',
    disciplineId: 'graphic',
    title: 'El Pañuelo — Rosalía & Romeo Santos',
    subtitle: 'Cartel de videoclip musical',
    role: 'Diseño gráfico, composición y tratamiento de imagen',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Cartel para «El Pañuelo», de Rosalía y Romeo Santos. Una escena nocturna en rojo y negro con arquitectura iluminada, público y un eje tipográfico de gran contundencia.',
    gallery: [
      {
        id: 'el-panuelo-cartel',
        src: elPanuelo,
        alt: 'Cartel de «El Pañuelo» de Rosalía y Romeo Santos, con un conjunto arquitectónico iluminado en rojo sobre fondo negro y el título en letras rojas.',
        caption: 'Cartel — "El Pañuelo" · Rosalía & Romeo Santos',
        aspectRatio: '259 / 324',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar año, software y créditos del proyecto.',
  },
  {
    id: 'laura-dalmau-steps',
    slug: 'laura-dalmau-steps-choreo',
    disciplineId: 'graphic',
    title: 'Laura Dalmau — Steps + Choreo',
    subtitle: 'Cartel de evento de danza urbana',
    role: 'Diseño gráfico y composición tipográfica',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Cartel para el taller Steps + Choreo de Laura Dalmau en Star Factory Sevilla. Una pieza rosa y granate, con retrato y tipografía editorial, pensada para comunicar un taller de danza urbana.',
    gallery: [
      {
        id: 'laura-dalmau-cartel',
        src: lauraDalmauSteps,
        alt: 'Cartel rosa y granate del taller Steps + Choreo de Laura Dalmau, con retrato de la bailarina y tipografía editorial.',
        caption: 'Cartel — Laura Dalmau · Steps + Choreo',
        aspectRatio: '185 / 328',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar ortografía del apellido (Dalmau / Daimau), año y créditos.',
  },
  {
    id: 'jose-ballesteros-workshop',
    slug: 'jose-ballesteros-workshop',
    disciplineId: 'graphic',
    title: 'Jose Ballesteros — Workshop',
    subtitle: 'Cartel de evento de danza urbana',
    role: 'Diseño gráfico y composición tipográfica',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Cartel para el workshop de Jose Ballesteros en Sevilla Dance Center. Tipografía condensada en azul eléctrico, un retrato recortado y una retícula de estrellas que aporta movimiento a la pieza.',
    gallery: [
      {
        id: 'jose-ballesteros-cartel',
        src: joseBallesterosWorkshop,
        alt: 'Cartel del workshop de Jose Ballesteros en Sevilla Dance Center, con tipografía azul condensada, retrato del bailarín y estrellas de fondo.',
        caption: 'Cartel — Jose Ballesteros Workshop · Sevilla Dance Center',
        aspectRatio: '190 / 327',
        kind: 'poster',
      },
    ],
    reviewNote: 'Confirmar año, software y créditos del proyecto.',
  },
  {
    id: 'diseno-de-logotipos',
    slug: 'diseno-de-logotipos',
    disciplineId: 'graphic',
    title: 'Diseño de logotipos',
    subtitle: 'Identidad gráfica: marca personal y proyecto CYCA',
    role: 'Diseño de identidad, construcción geométrica y tipografía',
    // TODO(confirmar): añadir año y software empleado.
    description:
      'Dos ejercicios de identidad gráfica: el logotipo personal de diseño gráfico, construido a partir de trazos geométricos rosas, y CYCA, logotipo para un proyecto universitario de mobiliario ecológico con retícula y proporciones definidas.',
    gallery: [
      {
        id: 'logo-mb',
        src: logoMb,
        alt: 'Logotipo personal de diseño gráfico en color rosa, formado por trazos geométricos inclinados.',
        caption: 'Logotipo personal de diseño gráfico',
        aspectRatio: '233 / 82',
        kind: 'logo',
      },
      {
        id: 'logo-cyca',
        src: logoCyca,
        alt: 'Lámina del logotipo CYCA en color dorado: símbolo vegetal, retícula geométrica y estudio de proporciones.',
        caption: 'CYCA — Logotipo para proyecto universitario de mobiliario ecológico',
        aspectRatio: '256 / 340',
        kind: 'logo',
      },
    ],
    reviewNote: 'Añadir año de realización.',
  },
]

/* -------------------------------------------------------------------------- */
/*  Selectores derivados — los contadores nunca se hardcodean                 */
/* -------------------------------------------------------------------------- */

export const getProjectsByDiscipline = (disciplineId: DisciplineId): Project[] =>
  projects.filter((project) => project.disciplineId === disciplineId)

export const getProjectById = (projectId: string): Project | undefined =>
  projects.find((project) => project.id === projectId)

export const getDisciplineProjectCount = (disciplineId: DisciplineId): number =>
  getProjectsByDiscipline(disciplineId).length

export const getDisciplineById = (disciplineId: DisciplineId): Discipline => {
  const discipline = disciplines.find((item) => item.id === disciplineId)

  if (!discipline) {
    throw new Error(`Disciplina no encontrada: ${disciplineId}`)
  }

  return discipline
}

export const formatPieceCount = (count: number): string =>
  `${count} ${count === 1 ? 'pieza' : 'piezas'}`

export const formatImageCount = (count: number): string =>
  `${count} ${count === 1 ? 'imagen' : 'imágenes'}`

/** Etiqueta de un enlace de navegación a partir de su ancla (evita duplicar textos). */
export const getNavLabel = (href: `#${string}`): string =>
  siteConfig.navItems.find((item) => item.href === href)?.label ?? ''
