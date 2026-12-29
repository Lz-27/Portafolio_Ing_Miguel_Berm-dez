import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { IndexOverlay } from './components/layout/IndexOverlay'
import { Navbar } from './components/layout/Navbar'
import { ChapterDivider } from './components/sections/ChapterDivider'
import { ReadingProgress } from './components/ui/ReadingProgress'
import {
  aboutContent,
  disciplines,
  formatPieceCount,
  getDisciplineProjectCount,
  getProjectsByDiscipline,
  resume,
  siteConfig,
} from './data/portfolioData'
import { useActiveTheme } from './hooks/useActiveTheme'

const navLabel = (href: `#${string}`): string =>
  siteConfig.navItems.find((item) => item.href === href)?.label ?? ''

/**
 * Shell editorial temporal de la Fase 2: integra Navbar adaptativo, IndexOverlay,
 * ReadingProgress y ChapterDivider sobre secciones mínimas con datos reales para
 * validar navegación, inversión de tema y accesibilidad. Las secciones narrativas
 * (Hero, About, Resume, EditorialIndex y catálogo de obras) se implementan en las
 * fases 3 y 4 del plan.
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
        {/* Portada temporal — se sustituye en Fase 3 */}
        <section
          id="inicio"
          data-theme="light"
          className="flex min-h-svh flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14"
        >
          <h1 className="font-display text-[clamp(3.25rem,15.2vw,15rem)] font-black leading-[0.8] tracking-display">
            {siteConfig.heroTitle}
          </h1>
          <div className="mt-8 grid gap-4 border-t border-ink pt-5 md:grid-cols-2">
            <p className="max-w-md text-sm font-light md:text-base">{siteConfig.name}</p>
            <p className="max-w-md text-sm font-light text-muted-light md:justify-self-end md:text-right md:text-base">
              {siteConfig.role}
            </p>
          </div>
        </section>

        {/* Hola! temporal — se sustituye en Fase 3 */}
        <section
          id="hola"
          data-theme="light"
          className="border-t border-subtle-light px-5 py-20 md:px-10 md:py-28"
        >
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-numeric text-xs uppercase tracking-[0.2em] text-muted-light">
                {navLabel('#hola')}
              </p>
              <h2 className="mt-4 font-display text-[clamp(3.5rem,8vw,7rem)] font-black leading-[0.85] tracking-heading">
                {aboutContent.heading}
              </h2>
            </div>
            <div className="space-y-5 md:col-span-7 md:pt-10">
              {aboutContent.paragraphs.slice(0, 2).map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-[62ch] text-base font-light leading-relaxed md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* CV temporal — se sustituye en Fase 3 */}
        <section
          id="cv"
          data-theme="light"
          className="border-t border-subtle-light px-5 py-20 md:px-10 md:py-28"
        >
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-numeric text-xs uppercase tracking-[0.2em] text-muted-light">
                {navLabel('#cv')}
              </p>
              <h2 className="mt-4 font-display text-[clamp(3.5rem,8vw,7rem)] font-black leading-[0.85] tracking-heading">
                {siteConfig.shortName}
              </h2>
            </div>
            <div className="md:col-span-8">
              <ul className="border-t border-ink">
                {resume.education.map((entry) => (
                  <li
                    key={entry.id}
                    className="grid gap-1 border-b border-subtle-light py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                  >
                    <span className="font-numeric text-xs text-muted-light">{entry.period}</span>
                    <div>
                      <p className="font-medium">{entry.degree}</p>
                      <p className="text-sm text-muted-light">{entry.institution}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-light">
                {resume.software.map((item) => item.name).join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* Índice temporal — se sustituye en Fase 3 */}
        <section
          id="indice"
          data-theme="light"
          className="border-t border-subtle-light px-5 py-20 md:px-10 md:py-28"
        >
          <h2 className="font-display text-[clamp(3.5rem,8vw,7rem)] font-black leading-[0.85] tracking-heading">
            {navLabel('#indice')}
          </h2>
          <ul className="mt-12 border-t border-ink">
            {disciplines.map((discipline) => (
              <li key={discipline.id} className="border-b border-subtle-light">
                <a
                  href={`#${discipline.anchorId}`}
                  className="flex items-baseline gap-4 py-5 transition-colors hover:text-muted-light md:gap-8"
                >
                  <span className="w-8 font-numeric text-xs text-muted-light md:text-sm">
                    {discipline.number}
                  </span>
                  <span className="flex-1 font-display text-2xl font-bold tracking-heading md:text-4xl">
                    {discipline.title}
                  </span>
                  <span className="font-numeric text-xs text-muted-light">
                    {formatPieceCount(getDisciplineProjectCount(discipline.id))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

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
          className="min-h-[60vh] border-t border-subtle-light px-5 py-20 md:px-10 md:py-28"
        >
          <p className="font-numeric text-xs uppercase tracking-[0.2em] text-muted-light">
            {navLabel('#contacto')}
          </p>
          <h2 className="mt-4 font-display text-[clamp(3rem,7vw,6rem)] font-black leading-[0.85] tracking-heading">
            {navLabel('#contacto')}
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
