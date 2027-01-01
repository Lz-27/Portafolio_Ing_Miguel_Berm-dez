import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, X } from 'lucide-react'
import { getDisciplineById, siteConfig } from '../../data/portfolioData'
import type { Project } from '../../types/portfolio'

export interface ProjectModalProps {
  project: Project
  /** Imagen con la que se abre la galería (0 = portada). */
  initialIndex?: number
  onClose: () => void
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

function pad2(value: number): string {
  return String(value).padStart(2, '0')
}

function clampIndex(value: number, total: number): number {
  if (total <= 0) {
    return 0
  }
  return Math.min(Math.max(0, Math.trunc(value)), total - 1)
}

/**
 * Caso de estudio y lightbox de alta resolución. Se monta solo cuando hay una
 * obra seleccionada (`AnimatePresence` en `App` controla entrada y salida).
 *
 * - Hoja editorial blanco/negro a pantalla completa sobre un marco negro:
 *   escenario de imagen + tira de miniaturas a la izquierda y ficha de la obra
 *   a la derecha (título, subtítulo, descripción, metadatos y créditos).
 * - Galería multi-imagen con controles `←` / `→` (clic, teclado y miniaturas)
 *   e indicador `01 / N`; los campos vacíos se omiten y `reviewNote` nunca se
 *   renderiza.
 * - Modo zoom limpio sobre fondo negro para inspeccionar texturas y tipografía.
 * - Accesibilidad: `role="dialog"`, `aria-modal`, `aria-labelledby`, foco
 *   inicial en el cierre, trampa de `Tab`, cierre con `ESC` o clic en el marco
 *   negro, bloqueo del scroll de fondo y retorno del foco al disparador.
 */
export function ProjectModal({ project, initialIndex = 0, onClose }: ProjectModalProps) {
  const { ui } = siteConfig
  const shouldReduceMotion = useReducedMotion()
  const discipline = getDisciplineById(project.disciplineId)
  const { gallery } = project
  const total = gallery.length

  const [index, setIndex] = useState(() => clampIndex(initialIndex, total))
  const [zoomed, setZoomed] = useState(false)

  const dialogRef = useRef<HTMLDivElement>(null)
  const zoomLayerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const zoomTriggerRef = useRef<HTMLButtonElement>(null)
  const zoomCloseRef = useRef<HTMLButtonElement>(null)
  const wasZoomedRef = useRef(false)

  const media = gallery[index] ?? gallery[0]
  const hasMultiple = total > 1
  const counter = `${pad2(total > 0 ? index + 1 : 0)} / ${pad2(total)}`

  const goPrev = useCallback(() => {
    if (total > 1) {
      setIndex((current) => (current - 1 + total) % total)
    }
  }, [total])

  const goNext = useCallback(() => {
    if (total > 1) {
      setIndex((current) => (current + 1) % total)
    }
  }, [total])

  const paragraphs = useMemo(
    () =>
      project.description
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
    [project.description],
  )

  const metaItems = useMemo(() => {
    const items: { label: string; value: string }[] = [
      {
        label: ui.projectDiscipline,
        value: `${discipline.number} — ${discipline.title}`,
      },
    ]

    if (project.collaborators?.length) {
      items.push({
        label: ui.projectCollaboration,
        value: project.collaborators.join(', '),
      })
    }
    if (project.year) {
      items.push({ label: ui.projectYear, value: project.year })
    }
    if (project.software?.length) {
      items.push({ label: ui.projectSoftware, value: project.software.join(', ') })
    }
    if (project.role) {
      items.push({ label: ui.projectRole, value: project.role })
    }

    return items
  }, [discipline, project, ui])

  /* Bloqueo del scroll de fondo + retorno del foco al disparador */
  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const { documentElement, body } = document
    const previousHtmlOverflow = documentElement.style.overflow
    const previousBodyOverflow = body.style.overflow

    documentElement.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    return () => {
      documentElement.style.overflow = previousHtmlOverflow
      body.style.overflow = previousBodyOverflow
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [])

  /* Foco inicial en el botón de cierre */
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  /* Foco al entrar y salir del modo zoom */
  useEffect(() => {
    if (zoomed) {
      wasZoomedRef.current = true
      const frame = window.requestAnimationFrame(() => {
        zoomCloseRef.current?.focus({ preventScroll: true })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (wasZoomedRef.current) {
      wasZoomedRef.current = false
      zoomTriggerRef.current?.focus({ preventScroll: true })
    }
  }, [zoomed])

  /* Teclado: ESC, flechas para navegar y trampa de foco con Tab / Shift+Tab */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (zoomed) {
          setZoomed(false)
        } else {
          onClose()
        }
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const root = zoomed ? zoomLayerRef.current : dialogRef.current
      if (!root) {
        return
      }

      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null)

      if (focusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !(active instanceof Node && root.contains(active))) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !(active instanceof Node && root.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev, onClose, zoomed])

  /* Cierre al pulsar el marco negro alrededor de la hoja */
  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  if (!media) {
    return null
  }

  const fadeTransition = { duration: shouldReduceMotion ? 0 : 0.24, ease: EASE_OUT }

  const iconButtonClass =
    'inline-flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-print-hide
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: EASE_OUT }}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[70] flex bg-ink p-0 text-ink sm:p-4 lg:p-6"
    >
      {/* Hoja editorial */}
      <div
        inert={zoomed}
        aria-hidden={zoomed || undefined}
        className="relative mx-auto flex h-full w-full max-w-[1680px] flex-col overflow-hidden bg-canvas"
      >
        {/* Cabecera propia del diálogo (no `<header>`: evita duplicar el banner de la página) */}
        <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-ink px-5 md:px-10">
          <p className="min-w-0 truncate font-numeric text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-muted-light">
            <span>{discipline.number}</span>
            <span aria-hidden="true"> — </span>
            <span>{discipline.title}</span>
          </p>

          <div className="flex shrink-0 items-center gap-4 md:gap-6">
            <span className="font-numeric text-xs font-medium tracking-[0.16em]">
              {counter}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={ui.closeProject}
              className="inline-flex items-center gap-2 py-1 font-numeric text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 hover:text-muted-light"
            >
              {ui.closeProject}
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="scrollbar-light min-h-0 flex-1 overflow-y-auto overscroll-contain lg:overflow-hidden">
          <div className="lg:grid lg:h-full lg:grid-cols-12">
            {/* Escenario + controles */}
            <div className="scrollbar-light flex flex-col lg:col-span-8 lg:min-h-0 lg:overflow-y-auto">
              <div className="flex min-h-[38vh] flex-1 items-center justify-center px-4 py-8 md:px-10 md:py-10">
                {/* Marco con proporción conocida: reserva el espacio antes de que cargue la imagen (CLS = 0) */}
                <div
                  style={{ aspectRatio: media.aspectRatio ?? '4 / 3' }}
                  className="relative max-h-[52vh] w-full lg:max-h-[60vh]"
                >
                  <motion.img
                    key={media.id}
                    src={media.src}
                    alt={media.alt}
                    decoding="async"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={fadeTransition}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-subtle-light px-5 py-3 md:px-10">
                <p className="min-w-0 flex-1 truncate font-numeric text-[0.6875rem] uppercase tracking-[0.18em] text-muted-light">
                  {media.caption ?? ''}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  {hasMultiple ? (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={ui.previousImage}
                        className={iconButtonClass}
                      >
                        <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={ui.nextImage}
                        className={iconButtonClass}
                      >
                        <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </>
                  ) : null}

                  <button
                    ref={zoomTriggerRef}
                    type="button"
                    onClick={() => setZoomed(true)}
                    aria-label={ui.zoomIn}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-ink px-3 font-numeric text-[0.625rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas sm:px-3.5"
                  >
                    <Maximize2 size={13} strokeWidth={1.75} aria-hidden="true" />
                    {ui.zoomIn}
                  </button>
                </div>
              </div>

              {hasMultiple ? (
                <div
                  role="group"
                  aria-label={ui.galleryLabel}
                  className="border-t border-subtle-light px-5 py-4 md:px-10"
                >
                  <ul className="scrollbar-light flex gap-3 overflow-x-auto pb-1">
                    {gallery.map((item, itemIndex) => {
                      const isCurrent = itemIndex === index

                      return (
                        <li key={item.id} className="shrink-0">
                          <button
                            type="button"
                            onClick={() => setIndex(itemIndex)}
                            aria-label={item.caption ?? item.alt}
                            aria-current={isCurrent ? 'true' : undefined}
                            className={`relative block h-16 w-16 border p-1 transition-colors duration-200 ${
                              isCurrent
                                ? 'border-ink'
                                : 'border-subtle-light hover:border-muted-light'
                            }`}
                          >
                            <img
                              src={item.src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                            {isCurrent ? (
                              <span
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 h-0.5 bg-ink"
                              />
                            ) : null}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}
            </div>

            {/* Ficha de la obra */}
            <aside
              tabIndex={0}
              aria-label={ui.projectDetails}
              className="scrollbar-light border-t border-ink px-5 py-8 md:px-10 md:py-10 lg:col-span-4 lg:min-h-0 lg:overflow-y-auto lg:border-l lg:border-t-0"
            >
              <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
                {discipline.number} — {discipline.title}
              </p>

              <h2
                id="project-modal-title"
                className="mt-4 font-display text-[clamp(2rem,3.2vw,3.25rem)] font-black leading-[0.9] tracking-heading"
              >
                {project.title}
              </h2>

              {project.subtitle ? (
                <p className="mt-4 text-base font-light leading-snug text-muted-light md:text-lg">
                  {project.subtitle}
                </p>
              ) : null}

              {paragraphs.length ? (
                <div className="mt-6 space-y-4 text-sm font-light leading-relaxed md:text-[0.9375rem]">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              <dl className="mt-8 border-t border-ink">
                {metaItems.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-subtle-light py-3"
                  >
                    <dt className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light">
                      {item.label}
                    </dt>
                    <dd className="text-sm leading-snug">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {project.credits ? (
                <p className="mt-5 text-xs font-light leading-relaxed text-muted-light">
                  {project.credits}
                </p>
              ) : null}
            </aside>
          </div>
        </div>
      </div>

      {/* Modo zoom limpio */}
      {zoomed ? (
        <motion.div
          ref={zoomLayerRef}
          data-zoom-layer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={fadeTransition}
          className="fixed inset-0 z-10 flex flex-col bg-ink text-canvas"
        >
          <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-subtle-dark px-5 md:px-10">
            <span className="font-numeric text-xs font-medium tracking-[0.16em]">
              {counter}
            </span>
            <button
              ref={zoomCloseRef}
              type="button"
              onClick={() => setZoomed(false)}
              aria-label={ui.zoomOut}
              className="inline-flex items-center gap-2 py-1 font-numeric text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-200 hover:text-muted-dark"
            >
              {ui.zoomOut}
              <Minimize2 size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-6 md:px-20 md:py-10">
            {hasMultiple ? (
              <button
                type="button"
                onClick={goPrev}
                aria-label={ui.previousImage}
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-subtle-dark text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink md:left-6"
              >
                <ArrowLeft size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : null}

            <motion.img
              key={media.id}
              src={media.src}
              alt={media.alt}
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={fadeTransition}
              className="max-h-full max-w-full object-contain"
            />

            {hasMultiple ? (
              <button
                type="button"
                onClick={goNext}
                aria-label={ui.nextImage}
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-subtle-dark text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink md:right-6"
              >
                <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="shrink-0 px-5 pb-5 text-center md:pb-6">
            <p className="font-numeric text-[0.6875rem] uppercase tracking-[0.18em] text-muted-dark">
              {media.caption ?? ''}
            </p>
          </div>
        </motion.div>
      ) : null}
    </motion.div>
  )
}

export default ProjectModal
