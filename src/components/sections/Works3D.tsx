import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import {
  formatPieceCount,
  getDisciplineById,
  getProjectsByDiscipline,
  siteConfig,
} from '../../data/portfolioData'
import type { Project } from '../../types/portfolio'
import { WorkCard } from '../ui/WorkCard'
import { ChapterDivider } from './ChapterDivider'

export interface Works3DProps {
  onInspect: (project: Project, mediaIndex?: number) => void
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Columnas de la retícula asimétrica de 12 para las obras protagonistas:
 * la primera ocupa 7 columnas (paisaje) y la segunda 4 columnas desplazadas
 * a la derecha y ligeramente más abajo (retrato), dejando respirar la 8.ª.
 */
const FEATURED_SPANS = [
  'md:col-span-7',
  'md:col-span-4 md:col-start-9 md:mt-24',
  'md:col-span-6',
]

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function splitParagraphs(description: string): string[] {
  return description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}

/**
 * Capítulo 01 — Modelado y Renderizado 3D. Banda negra `ChapterDivider`,
 * retícula asimétrica de 12 columnas para las obras protagonistas (Entorno
 * arquitectónico y Composición de la imagen) y filas editoriales para el resto,
 * con todas las imágenes de cada galería inspeccionables en el visor.
 */
export function Works3D({ onInspect }: Works3DProps) {
  const discipline = getDisciplineById('3d')
  const works = getProjectsByDiscipline('3d')
  const featuredWorks = works.filter((project) => project.featured)
  const secondaryWorks = works.filter((project) => !project.featured)

  return (
    <section
      aria-labelledby={`${discipline.anchorId}-title`}
      data-theme="light"
      className="bg-canvas"
    >
      <ChapterDivider
        id={discipline.anchorId}
        number={discipline.number}
        title={discipline.title}
        subtitle={discipline.subtitle}
        countLabel={formatPieceCount(works.length)}
      />

      <div className="px-5 py-14 text-ink md:px-10 md:py-20">
        <p className="max-w-[54ch] text-base font-light leading-relaxed text-muted-light md:text-lg">
          {discipline.description}
        </p>

        {featuredWorks.length ? (
          <div className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-12 md:gap-x-10">
            {featuredWorks.map((project, index) => (
              <WorkCard
                key={project.id}
                project={project}
                onInspect={onInspect}
                className={FEATURED_SPANS[index] ?? 'md:col-span-6'}
              />
            ))}
          </div>
        ) : null}

        {secondaryWorks.map((project, index) => (
          <SecondaryWork
            key={project.id}
            project={project}
            order={featuredWorks.length + index + 1}
            onInspect={onInspect}
          />
        ))}
      </div>
    </section>
  )
}

interface SecondaryWorkProps {
  project: Project
  order: number
  onInspect: (project: Project, mediaIndex?: number) => void
}

/**
 * Fila editorial para obras 3D secundarias: ficha con rol, colaboración y
 * descripción a la izquierda; galería completa de la obra a la derecha.
 */
function SecondaryWork({ project, order, onInspect }: SecondaryWorkProps) {
  const { ui } = siteConfig
  const paragraphs = splitParagraphs(project.description)

  const metaItems: { label: string; value: string }[] = [
    { label: ui.projectRole, value: project.role },
  ]
  if (project.collaborators?.length) {
    metaItems.push({
      label: ui.projectCollaboration,
      value: project.collaborators.join(', '),
    })
  }
  if (project.year) {
    metaItems.push({ label: ui.projectYear, value: project.year })
  }
  if (project.software?.length) {
    metaItems.push({ label: ui.projectSoftware, value: project.software.join(', ') })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      className="mt-16 border-t border-ink pt-8 md:mt-24 md:grid md:grid-cols-12 md:gap-x-10 md:pt-10"
    >
      <div className="md:col-span-4">
        <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
          {pad2(order)}
        </p>
        <h3 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-black leading-[0.92] tracking-heading">
          {project.title}
        </h3>
        {project.subtitle ? (
          <p className="mt-3 text-base font-light leading-snug text-muted-light">
            {project.subtitle}
          </p>
        ) : null}

        <dl className="mt-6 border-t border-ink text-sm">
          {metaItems.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-subtle-light py-2.5"
            >
              <dt className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                {item.label}
              </dt>
              <dd className="font-light leading-snug">{item.value}</dd>
            </div>
          ))}
        </dl>

        {paragraphs.length ? (
          <div className="mt-5 space-y-3 text-sm font-light leading-relaxed">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => onInspect(project, 0)}
          className="mt-7 inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-numeric text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas"
        >
          {ui.inspectWork}
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-8 md:col-span-8 md:mt-0">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
          {project.gallery.map((media, mediaIndex) => (
            <li key={media.id}>
              <button
                type="button"
                onClick={() => onInspect(project, mediaIndex)}
                aria-label={`${ui.inspectWork}: ${project.title} — ${media.caption ?? media.alt}`}
                className="group block w-full text-left"
              >
                <div
                  style={{ aspectRatio: media.aspectRatio ?? '4 / 3' }}
                  className="relative w-full border border-subtle-light bg-canvas transition-colors duration-300 group-hover:border-ink"
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </div>
                <p className="mt-2 font-numeric text-[0.625rem] uppercase tracking-[0.18em] text-muted-light">
                  {pad2(mediaIndex + 1)}
                  {media.caption ? ` · ${media.caption}` : ''}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export default Works3D
