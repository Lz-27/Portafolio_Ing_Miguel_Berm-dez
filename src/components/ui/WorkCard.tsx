import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { formatImageCount, siteConfig } from '../../data/portfolioData'
import type { Project } from '../../types/portfolio'

export type WorkCardFrame = 'native' | 'poster'

export interface WorkCardProps {
  project: Project
  /**
   * `native`: marco con la proporción nativa de la portada (obras 3D y producto).
   * `poster`: marco vertical `3/4` con `object-contain` para no recortar carteles.
   */
  frame?: WorkCardFrame
  onInspect: (project: Project, mediaIndex?: number) => void
  className?: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Tarjeta editorial de obra: portada sin recortes + pie con título, tipo,
 * colaboración, línea de 1px, número de imágenes y disparador de inspección.
 *
 * Toda la tarjeta es accionable mediante un botón extendido (`::after` absoluto)
 * dentro del título, de modo que el HTML sigue siendo válido (sin encabezados
 * dentro de un `<button>`) y el foco de teclado rodea la pieza completa.
 */
export function WorkCard({ project, frame = 'native', onInspect, className }: WorkCardProps) {
  const { ui } = siteConfig
  const { title, subtitle, collaborators, gallery } = project
  const cover = gallery[0]

  if (!cover) {
    return null
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      className={`group relative has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-[6px] has-[button:focus-visible]:outline-ink ${
        className ?? ''
      }`}
    >
      {frame === 'poster' ? (
        <div className="aspect-[3/4] w-full border border-subtle-light bg-canvas p-3 transition-colors duration-300 group-hover:border-ink md:p-4">
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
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
      )}

      <div className="mt-4 border-t border-ink pt-3">
        <h3 className="font-display text-xl font-extrabold leading-[1.04] tracking-heading md:text-2xl">
          <button
            type="button"
            onClick={() => onInspect(project, 0)}
            aria-label={`${ui.inspectWork}: ${title}`}
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {title}
          </button>
        </h3>

        {subtitle ? (
          <p className="mt-1.5 text-sm font-light leading-snug text-muted-light">{subtitle}</p>
        ) : null}

        {collaborators?.length ? (
          <p className="mt-1 text-xs font-light leading-snug text-muted-light">
            {ui.projectCollaboration}: {collaborators.join(', ')}
          </p>
        ) : null}

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-subtle-light pt-3">
          <span className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light">
            {formatImageCount(gallery.length)}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-ink"
          >
            {ui.inspectWork}
            <ArrowUpRight
              size={13}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default WorkCard
