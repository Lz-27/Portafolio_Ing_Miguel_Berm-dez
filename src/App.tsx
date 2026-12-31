import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { IndexOverlay } from './components/layout/IndexOverlay'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { EditorialIndex } from './components/sections/EditorialIndex'
import { GraphicGallery } from './components/sections/GraphicGallery'
import { Hero } from './components/sections/Hero'
import { ProductShowcase } from './components/sections/ProductShowcase'
import { Resume } from './components/sections/Resume'
import { Works3D } from './components/sections/Works3D'
import { DisciplineFilter } from './components/ui/DisciplineFilter'
import { ProjectModal } from './components/ui/ProjectModal'
import { ReadingProgress } from './components/ui/ReadingProgress'
import {
  disciplines,
  formatPieceCount,
  getDisciplineById,
  getDisciplineProjectCount,
  getNavLabel,
  projects,
  siteConfig,
} from './data/portfolioData'
import { useActiveTheme } from './hooks/useActiveTheme'
import type { Discipline, DisciplineFilterValue, Project } from './types/portfolio'

/** Ancla de la barra de filtros; aterriza justo bajo el header. */
const CATALOG_ANCHOR = 'catalogo'

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Desplaza el scroll cuando React ya ha pintado el capítulo destino. */
function scrollToAnchor(anchorId: string) {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      document.getElementById(anchorId)?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      })
    })
  })
}

/**
 * Shell editorial del portafolio. Integra la navegación adaptativa (Navbar,
 * IndexOverlay y ReadingProgress), las secciones narrativas de la Fase 3
 * (Hero, About, Resume y EditorialIndex) y el catálogo de obras de la Fase 4:
 * barra de filtrado rápido de disciplinas, capítulos 01 / 02 / 03 y el visor
 * de caso de estudio (`ProjectModal`).
 *
 * El bloque de contacto sigue siendo provisional hasta la Fase 5 (Footer).
 */
export default function App() {
  const [indexOpen, setIndexOpen] = useState(false)
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineFilterValue>('all')
  const [selectedProject, setSelectedProject] = useState<{
    projectId: string
    mediaIndex: number
  } | null>(null)

  const activeDisciplineRef = useRef<DisciplineFilterValue>('all')
  const theme = useActiveTheme()

  useEffect(() => {
    activeDisciplineRef.current = activeDiscipline
  }, [activeDiscipline])

  const openIndex = useCallback(() => setIndexOpen(true), [])
  const closeIndex = useCallback(() => setIndexOpen(false), [])

  /*
   * Si un enlace (índice editorial, URL) apunta a un capítulo oculto por el
   * filtro activo, se restaura el catálogo completo antes de desplazar.
   */
  useEffect(() => {
    const syncFromHash = () => {
      const anchorId = window.location.hash.replace(/^#/, '')
      const discipline = disciplines.find((item) => item.anchorId === anchorId)
      if (!discipline) {
        return
      }

      const current = activeDisciplineRef.current
      if (current === 'all' || current === discipline.id) {
        return
      }

      setActiveDiscipline('all')
      scrollToAnchor(anchorId)
    }

    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  /*
   * Cambio de filtro: aísla la disciplina (o restaura todo el catálogo),
   * sincroniza el hash y aterriza en el capítulo o en la barra de filtros.
   */
  const handleFilterChange = useCallback((next: DisciplineFilterValue) => {
    if (next === activeDisciplineRef.current) {
      return
    }

    setActiveDiscipline(next)
    const anchorId = next === 'all' ? CATALOG_ANCHOR : getDisciplineById(next).anchorId
    window.history.replaceState(null, '', `#${anchorId}`)
    scrollToAnchor(anchorId)
  }, [])

  /* El overlay se cierra antes de desplazar: si el capítulo estaba filtrado,
   * se vuelve a mostrar todo el catálogo para que el ancla exista. */
  const handleOverlayNavigate = useCallback((href: `#${string}`) => {
    const discipline = disciplines.find((item) => `#${item.anchorId}` === href)
    if (!discipline) {
      return
    }

    setActiveDiscipline((current) =>
      current === 'all' || current === discipline.id ? current : 'all',
    )
  }, [])

  const openProject = useCallback((project: Project, mediaIndex = 0) => {
    setSelectedProject({ projectId: project.id, mediaIndex })
  }, [])

  const closeProject = useCallback(() => setSelectedProject(null), [])

  const activeProject = selectedProject
    ? (projects.find((item) => item.id === selectedProject.projectId) ?? null)
    : null

  const visibleCount =
    activeDiscipline === 'all' ? projects.length : getDisciplineProjectCount(activeDiscipline)

  const visibleDisciplines =
    activeDiscipline === 'all'
      ? disciplines
      : disciplines.filter((discipline) => discipline.id === activeDiscipline)

  const renderChapter = (discipline: Discipline) => {
    switch (discipline.id) {
      case '3d':
        return <Works3D key={discipline.id} onInspect={openProject} />
      case 'product':
        return <ProductShowcase key={discipline.id} onInspect={openProject} />
      case 'graphic':
        return <GraphicGallery key={discipline.id} onInspect={openProject} />
      default:
        return null
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenido"
        data-print-hide
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-4 focus:z-[90] focus:border focus:border-ink focus:bg-canvas focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        {siteConfig.ui.skipToContent}
      </a>

      <ReadingProgress theme={theme} />
      <Navbar theme={theme} onOpenIndex={openIndex} indexOpen={indexOpen} />
      <IndexOverlay
        open={indexOpen}
        onClose={closeIndex}
        onNavigate={handleOverlayNavigate}
      />

      <main id="contenido" className="scroll-mt-16 bg-canvas text-ink">
        <Hero />

        <About />

        <Resume />

        <EditorialIndex />

        {/* Catálogo de obras: barra de filtros anclada bajo el header + capítulos */}
        <div id={CATALOG_ANCHOR} className="scroll-mt-16 bg-canvas">
          <div className="sticky top-16 z-30" data-print-hide>
            <DisciplineFilter
              disciplines={disciplines}
              active={activeDiscipline}
              countLabel={formatPieceCount(visibleCount)}
              onChange={handleFilterChange}
            />
          </div>

          {visibleDisciplines.map((discipline) => renderChapter(discipline))}
        </div>

        {/* Contacto temporal — se sustituye por Footer en Fase 5 */}
        <section
          id="contacto"
          data-theme="light"
          className="scroll-mt-16 border-t border-subtle-light px-5 py-20 md:px-10 md:py-28"
        >
          <p className="font-numeric text-xs uppercase tracking-[0.2em] text-muted-light">
            {getNavLabel('#contacto')}
          </p>
          <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] font-black leading-[0.85] tracking-heading">
            {getNavLabel('#contacto')}
          </h2>
          <p className="mt-6 text-base font-light text-muted-light">
            {siteConfig.contact.location} · {siteConfig.contact.phone}
          </p>
          {siteConfig.contact.email ? (
            <p className="mt-2 text-base font-light">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline decoration-1 underline-offset-4 transition-colors hover:text-muted-light"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          ) : null}
        </section>
      </main>

      <AnimatePresence>
        {activeProject && selectedProject ? (
          <ProjectModal
            key="project-modal"
            project={activeProject}
            initialIndex={selectedProject.mediaIndex}
            onClose={closeProject}
          />
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  )
}
