import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from 'framer-motion'
import { disciplines, getNavLabel, siteConfig } from '../../data/portfolioData'
import type { Discipline, DisciplineId } from '../../types/portfolio'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Ancho exterior (px) de la vista previa flotante en escritorio. */
const PREVIEW_WIDTH = 288
const PREVIEW_PADDING = 8
const PREVIEW_CAPTION_HEIGHT = 28
const PREVIEW_GAP = 28
const PREVIEW_TOP_LIMIT = 88

function getPreviewHeight(discipline: Discipline): number {
  const [w, h] = discipline.previewAspect.split('/').map((part) => Number.parseFloat(part))
  const innerWidth = PREVIEW_WIDTH - PREVIEW_PADDING * 2

  if (!w || !h) {
    return innerWidth
  }

  return (innerWidth * h) / w
}

/**
 * Índice editorial fiel a la lámina original: titular «Índice» arriba a la
 * izquierda, gran espacio negativo y lista numerada (01 / 02 / 03) abajo a la
 * derecha con líneas de 1px. Al pasar el cursor por cada disciplina (solo
 * dispositivos con hover real y puntero fino) aparece una vista previa flotante
 * a la izquierda de la lista que sigue al cursor en vertical, fuera del flujo
 * del documento (sin layout shift).
 */
export function EditorialIndex() {
  const { indexLabel, indexNav } = siteConfig.ui
  const shouldReduceMotion = useReducedMotion()

  const [canHover, setCanHover] = useState(false)
  const [activeId, setActiveId] = useState<DisciplineId | null>(null)
  const navRef = useRef<HTMLElement>(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setCanHover(query.matches)

    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const activeDiscipline = disciplines.find((discipline) => discipline.id === activeId) ?? null

  const handlePointerMove = (
    event: PointerEvent<HTMLAnchorElement>,
    discipline: Discipline,
  ) => {
    if (!canHover || event.pointerType === 'touch') {
      return
    }

    const previewHeight =
      getPreviewHeight(discipline) + PREVIEW_PADDING * 2 + PREVIEW_CAPTION_HEIGHT

    // La vista previa se ancla a la izquierda de la lista para no tapar nunca
    // el título que se está señalando; en vertical acompaña al cursor.
    const navLeft = navRef.current?.getBoundingClientRect().left ?? event.clientX
    let nextX = navLeft - PREVIEW_WIDTH - PREVIEW_GAP
    if (nextX < 16) {
      nextX = event.clientX + PREVIEW_GAP
    }

    const maxY = window.innerHeight - previewHeight - 16
    const nextY = Math.max(PREVIEW_TOP_LIMIT, Math.min(event.clientY - previewHeight / 2, maxY))

    pointerX.set(nextX)
    pointerY.set(nextY)
    setActiveId(discipline.id)
  }

  const clearPreview = () => setActiveId(null)

  return (
    <section
      id="indice"
      data-theme="light"
      aria-labelledby="index-title"
      className="relative scroll-mt-16 border-t border-subtle-light bg-canvas px-5 pb-20 pt-20 text-ink md:px-10 md:pb-28 md:pt-28"
    >
      <div className="flex min-h-[68vh] flex-col justify-between gap-16 md:min-h-[74vh] md:gap-24">
        <div>
          <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
            {getNavLabel('#indice')}
          </p>
          <h2
            id="index-title"
            className="mt-4 font-display text-[clamp(4.5rem,12vw,12rem)] font-black leading-[0.82] tracking-heading"
          >
            {indexLabel}
          </h2>
        </div>

        <motion.nav
          ref={navRef}
          aria-label={indexNav}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          onPointerLeave={clearPreview}
          className="w-full md:ml-auto md:w-[62%] lg:w-[48%]"
        >
          <ul>
            {disciplines.map((discipline) => (
              <li key={discipline.id} className="border-b border-ink">
                <a
                  href={`#${discipline.anchorId}`}
                  onPointerEnter={(event) => handlePointerMove(event, discipline)}
                  onPointerMove={(event) => handlePointerMove(event, discipline)}
                  onClick={clearPreview}
                  className="group flex items-baseline justify-between gap-6 py-4 md:py-5"
                >
                  <span className="font-numeric text-sm font-medium md:text-base">
                    {discipline.number}
                  </span>
                  <span className="text-right font-sans text-[clamp(1.375rem,2.6vw,2.5rem)] font-light leading-[1.1] tracking-[-0.02em] transition-transform duration-300 ease-out group-hover:-translate-x-1.5">
                    {discipline.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>

      <AnimatePresence>
        {canHover && activeDiscipline ? (
          <motion.div
            key={activeDiscipline.id}
            aria-hidden="true"
            data-print-hide
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: EASE_OUT }}
            style={{ x: pointerX, y: pointerY, width: PREVIEW_WIDTH }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden border border-ink bg-canvas p-2 lg:block"
          >
            <img
              src={activeDiscipline.previewImage}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ aspectRatio: activeDiscipline.previewAspect }}
              className="w-full"
            />
            <p className="flex items-baseline gap-2 px-0.5 pt-2 font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-ink">
              <span className="text-muted-light">{activeDiscipline.number}</span>
              <span className="truncate">{activeDiscipline.title}</span>
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default EditorialIndex
