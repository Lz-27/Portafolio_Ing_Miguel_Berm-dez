import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { IndexOverlay } from './components/layout/IndexOverlay'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { ChapterDivider } from './components/sections/ChapterDivider'
import { EditorialIndex } from './components/sections/EditorialIndex'
import { Hero } from './components/sections/Hero'
import { Resume } from './components/sections/Resume'
import { ReadingProgress } from './components/ui/ReadingProgress'
import {
  disciplines,
  formatPieceCount,
  getDisciplineProjectCount,
  getNavLabel,
  getProjectsByDiscipline,
  siteConfig,
} from './data/portfolioData'
import { useActiveTheme } from './hooks/useActiveTheme'

/**
 * Shell editorial del portafolio. Integra la navegación adaptativa (Navbar,
 * IndexOverlay y ReadingProgress) con las secciones narrativas definitivas de
 * la Fase 3 (Hero, About, Resume y EditorialIndex).
 *
 * Los capítulos de obras y el bloque de contacto son todavía estructuras
 * provisionales: el catálogo real llega en la Fase 4 y el Footer en la Fase 5.
 */
export default function App() {
  const [indexOpen, setIndexOpen] = useState(false)
  const theme = useActiveTheme()

  const openIndex = useCallback(() => setIndexOpen(true), [])
  const closeIndex = useCallback(() => setIndexOpen(false), [])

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
      <IndexOverlay open={indexOpen} onClose={closeIndex} />

      <main id="contenido" className="scroll-mt-16 bg-canvas text-ink">
        <Hero />

        <About />

        <Resume />

        <EditorialIndex />

        {/* Capítulos: banda oscura + obras — el catálogo completo llega en Fase 4 */}
        {disciplines.map((discipline) => (
          <section
            key={discipline.id}
            aria-labelledby={`${discipline.anchorId}-title`}
            data-theme="light"
            className="bg-canvas"
          >
            <ChapterDivider
              id={discipline.anchorId}
              number={discipline.number}
              title={discipline.title}
              subtitle={discipline.subtitle}
              countLabel={formatPieceCount(getDisciplineProjectCount(discipline.id))}
            />
            <div className="px-5 py-14 md:px-10 md:py-20">
              <p className="max-w-[58ch] text-lg font-light md:text-xl">
                {discipline.description}
              </p>
              <ul className="mt-10 grid gap-x-8 gap-y-6 border-t border-ink pt-8 sm:grid-cols-2 lg:grid-cols-3">
                {getProjectsByDiscipline(discipline.id).map((project) => (
                  <li key={project.id} className="border-t border-subtle-light pt-3">
                    <h3 className="font-display text-xl font-bold tracking-heading">
                      {project.title}
                    </h3>
                    {project.subtitle ? (
                      <p className="mt-1 text-sm text-muted-light">{project.subtitle}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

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
    </MotionConfig>
  )
}
