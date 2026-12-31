import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import {
  formatPieceCount,
  getDisciplineById,
  getProjectById,
  getProjectsByDiscipline,
  productShowcase,
  siteConfig,
} from '../../data/portfolioData'
import type { Project } from '../../types/portfolio'
import { ChapterDivider } from './ChapterDivider'

export interface ProductShowcaseProps {
  onInspect: (project: Project, mediaIndex?: number) => void
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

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
 * Capítulo 02 — Diseño de Producto. Abre con la misma banda negra que 01 y 03
 * y presenta un showcase full-width de BMO (logotipo pixelado multicolor +
 * render de estudio sobre blanco + ficha técnica lateral minimalista).
 *
 * Debajo se disponen, siempre derivadas de los datos y ocultas si están
 * vacías, la galería de proceso (bocetos, CAD, renders y prototipos), las
 * ranuras reservadas para material futuro y el resto de proyectos de producto
 * (TFG y próximos desarrollos).
 */
export function ProductShowcase({ onInspect }: ProductShowcaseProps) {
  const { ui } = siteConfig
  const discipline = getDisciplineById('product')
  const chapterProjects = getProjectsByDiscipline('product')
  const copy = productShowcase

  const featured =
    getProjectById(copy.featuredProjectId) ??
    chapterProjects.find((project) => project.featured) ??
    chapterProjects[0]

  const otherProjects = featured
    ? chapterProjects.filter((project) => project.id !== featured.id)
    : chapterProjects

  const gallery = featured?.gallery ?? []
  const renderCandidate = gallery.findIndex((media) => media.kind === 'render')
  const heroIndex = renderCandidate >= 0 ? renderCandidate : gallery.length ? 0 : -1
  const logoIndex = gallery.findIndex(
    (media, index) => media.kind === 'logo' && index !== heroIndex,
  )
  const logo = logoIndex >= 0 ? gallery[logoIndex] : null
  const heroMedia = heroIndex >= 0 ? gallery[heroIndex] : null
  const processMedia = gallery
    .map((media, index) => ({ media, index }))
    .filter(({ index }) => index !== logoIndex && index !== heroIndex)

  const paragraphs = featured ? splitParagraphs(featured.description) : []

  const metaItems: { label: string; value: string }[] = []
  if (featured) {
    if (featured.collaborators?.length) {
      metaItems.push({
        label: ui.projectCollaboration,
        value: featured.collaborators.join(', '),
      })
    }
    metaItems.push({ label: ui.projectRole, value: featured.role })
    if (featured.software?.length) {
      metaItems.push({ label: ui.projectSoftware, value: featured.software.join(', ') })
    }
    if (featured.year) {
      metaItems.push({ label: ui.projectYear, value: featured.year })
    }
  }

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
        countLabel={formatPieceCount(chapterProjects.length)}
      />

      <div className="px-5 py-14 text-ink md:px-10 md:py-20">
        {featured ? (
          <>
            {/* Showcase BMO */}
            <div className="grid gap-x-8 gap-y-10 md:grid-cols-12 md:gap-x-10">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: EASE_OUT }}
                className="md:col-span-7"
              >
                {logo ? (
                  <button
                    type="button"
                    onClick={() => onInspect(featured, logoIndex)}
                    aria-label={`${ui.inspectWork}: ${featured.title} — ${logo.caption ?? logo.alt}`}
                    className="block w-full max-w-[16rem] text-left transition-opacity duration-300 hover:opacity-80 sm:max-w-[19rem]"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ aspectRatio: logo.aspectRatio }}
                      className="h-auto w-full object-contain"
                    />
                  </button>
                ) : null}

                {heroMedia ? (
                  <button
                    type="button"
                    onClick={() => onInspect(featured, heroIndex)}
                    aria-label={`${ui.inspectWork}: ${featured.title}`}
                    className="group mt-8 block w-full max-w-[34rem] text-left md:ml-auto"
                  >
                    <div
                      style={{ aspectRatio: heroMedia.aspectRatio ?? '1 / 1' }}
                      className="relative w-full border border-subtle-light bg-canvas transition-colors duration-300 group-hover:border-ink"
                    >
                      <img
                        src={heroMedia.src}
                        alt={heroMedia.alt}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-contain"
                      />
                    </div>
                    {heroMedia.caption ? (
                      <p className="mt-2 font-numeric text-[0.625rem] uppercase tracking-[0.18em] text-muted-light">
                        {heroMedia.caption}
                      </p>
                    ) : null}
                  </button>
                ) : null}
              </motion.div>

              {/* Ficha técnica lateral */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT }}
                className="md:col-span-5 lg:col-span-4 lg:col-start-9"
              >
                <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
                  {copy.eyebrow}
                </p>
                <h3 className="mt-4 font-display text-[clamp(2.25rem,3.6vw,3.5rem)] font-black leading-[0.9] tracking-heading">
                  {featured.title}
                </h3>
                {featured.subtitle ? (
                  <p className="mt-4 text-base font-light leading-snug text-muted-light md:text-lg">
                    {featured.subtitle}
                  </p>
                ) : null}

                {metaItems.length ? (
                  <dl className="mt-8 border-t border-ink">
                    {metaItems.map((item) => (
                      <div
                        key={item.label}
                        className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-subtle-light py-3"
                      >
                        <dt className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                          {item.label}
                        </dt>
                        <dd className="text-sm font-medium leading-snug">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {paragraphs.length ? (
                  <div className="mt-6 space-y-4 text-sm font-light leading-relaxed md:text-[0.9375rem]">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}

                {featured.credits ? (
                  <p className="mt-5 text-xs font-light leading-relaxed text-muted-light">
                    {featured.credits}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={() => onInspect(featured, Math.max(0, heroIndex))}
                  className="mt-8 inline-flex w-full items-center justify-between gap-4 border border-ink bg-ink px-4 py-3.5 font-numeric text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink"
                >
                  {ui.inspectWork}
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </motion.div>
            </div>

            {/* Galería de proceso */}
            {processMedia.length ? (
              <section
                aria-labelledby="product-process-title"
                className="mt-16 border-t border-ink pt-8 md:mt-24 md:pt-10"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
                  <h3
                    id="product-process-title"
                    className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-none tracking-heading"
                  >
                    {copy.processTitle}
                  </h3>
                  <p className="max-w-[46ch] text-sm font-light leading-relaxed text-muted-light">
                    {copy.processDescription}
                  </p>
                </div>

                <div className="mt-8 gap-x-6 sm:columns-2 lg:columns-3 lg:gap-x-8">
                  {processMedia.map(({ media, index }) => (
                    <button
                      key={media.id}
                      type="button"
                      onClick={() => onInspect(featured, index)}
                      aria-label={`${ui.inspectWork}: ${featured.title} — ${media.caption ?? media.alt}`}
                      className="group mb-8 block w-full break-inside-avoid text-left lg:mb-10"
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
                      <div className="mt-2.5 flex items-baseline justify-between gap-4 border-t border-ink pt-2">
                        <p className="text-xs font-medium leading-snug">
                          {media.caption ?? media.alt}
                        </p>
                        <span className="shrink-0 font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                          {pad2(index + 1)}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Ranuras futuras: se ocultan solas si no hay ninguna planificada */}
            {featured.futureSlots?.length ? (
              <section
                aria-labelledby="product-future-title"
                className="mt-16 border-t border-ink pt-8 md:mt-24 md:pt-10"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
                  <h3
                    id="product-future-title"
                    className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-none tracking-heading"
                  >
                    {copy.futureSlotsTitle}
                  </h3>
                  <p className="max-w-[46ch] text-sm font-light leading-relaxed text-muted-light">
                    {copy.futureSlotsDescription}
                  </p>
                </div>

                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                  {featured.futureSlots.map((slot, index) => (
                    <li key={slot.id}>
                      <div
                        style={{ aspectRatio: slot.aspectRatio ?? '16 / 9' }}
                        className="flex flex-col items-center justify-center gap-2 border border-dashed border-muted-light bg-canvas px-6 text-center"
                      >
                        <span className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                          {pad2(index + 1)} · {ui.futureSlotStatus}
                        </span>
                        <span className="font-display text-lg font-extrabold leading-tight tracking-heading md:text-xl">
                          {slot.title}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-light leading-snug text-muted-light">
                        {slot.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </>
        ) : null}

        {/* Próximos proyectos / TFG */}
        {otherProjects.length ? (
          <section
            aria-labelledby="product-more-title"
            className="mt-16 border-t border-ink pt-8 md:mt-24 md:pt-10"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
              <div>
                <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
                  {copy.moreProjectsEyebrow}
                </p>
                <h3
                  id="product-more-title"
                  className="mt-3 font-display text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-none tracking-heading"
                >
                  {copy.moreProjectsTitle}
                </h3>
              </div>
              <p className="max-w-[46ch] text-sm font-light leading-relaxed text-muted-light">
                {copy.moreProjectsDescription}
              </p>
            </div>

            <div className="mt-10 space-y-14 md:mt-12 md:space-y-20">
              {otherProjects.map((project) => (
                <ProductProjectRow key={project.id} project={project} onInspect={onInspect} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </section>
  )
}

interface ProductProjectRowProps {
  project: Project
  onInspect: (project: Project, mediaIndex?: number) => void
}

/** Fila editorial para el resto de proyectos de producto (p. ej. HW 550). */
function ProductProjectRow({ project, onInspect }: ProductProjectRowProps) {
  const { ui } = siteConfig
  const cover = project.gallery[0]
  const paragraphs = splitParagraphs(project.description)

  const metaItems: { label: string; value: string }[] = []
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
      className="grid gap-x-8 gap-y-8 md:grid-cols-12 md:gap-x-10"
    >
      {cover ? (
        <div className="md:col-span-5 lg:col-span-4">
          <button
            type="button"
            onClick={() => onInspect(project, 0)}
            aria-label={`${ui.inspectWork}: ${project.title}`}
            className="group block w-full text-left"
          >
            <div
              style={{ aspectRatio: cover.aspectRatio ?? '4 / 3' }}
              className="relative w-full border border-subtle-light bg-canvas transition-colors duration-300 group-hover:border-ink"
            >
              <img
                src={cover.src}
                alt={cover.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
            {cover.caption ? (
              <p className="mt-2 font-numeric text-[0.625rem] uppercase tracking-[0.18em] text-muted-light">
                {cover.caption}
              </p>
            ) : null}
          </button>
        </div>
      ) : null}

      <div className="md:col-span-7 md:col-start-6">
        <h4 className="font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-black leading-[0.95] tracking-heading">
          {project.title}
        </h4>
        {project.subtitle ? (
          <p className="mt-3 text-base font-light leading-snug text-muted-light">
            {project.subtitle}
          </p>
        ) : null}

        {paragraphs.length ? (
          <div className="mt-5 space-y-3 text-sm font-light leading-relaxed md:text-[0.9375rem]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}

        {metaItems.length ? (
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
    </motion.article>
  )
}

export default ProductShowcase
