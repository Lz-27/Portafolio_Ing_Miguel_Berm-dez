import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type {
  SoftwareCategory,
  SoftwareCategoryFilter,
  SoftwareItem,
} from '../../types/portfolio'

export interface SoftwareGridProps {
  items: SoftwareItem[]
  filters: SoftwareCategoryFilter[]
  /** Etiqueta accesible del grupo de filtros. */
  filterLabel: string
  className?: string
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const PILL_LAYOUT_ID = 'software-filter-pill'

/**
 * Retícula monocromática de software con filtros suaves por categoría.
 * Los filtros son botones con `aria-pressed`; el fondo negro activo se
 * desliza con `layoutId` y las piezas entran/salen con `AnimatePresence`
 * (Framer Motion desactiva los desplazamientos con `prefers-reduced-motion`).
 */
export function SoftwareGrid({ items, filters, filterLabel, className }: SoftwareGridProps) {
  const [active, setActive] = useState<SoftwareCategory>('all')
  const shouldReduceMotion = useReducedMotion()

  const visibleItems =
    active === 'all' ? items : items.filter((item) => item.category === active)

  return (
    <div className={className}>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap items-center gap-1.5">
        {filters.map((filter) => {
          const isActive = filter.id === active

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter.id)}
              className={`relative isolate px-3 py-1.5 font-numeric text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                isActive ? 'text-canvas' : 'text-muted-light hover:text-ink'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId={PILL_LAYOUT_ID}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-ink"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 440, damping: 38 }
                  }
                />
              ) : null}
              {filter.label}
            </button>
          )
        })}
      </div>

      <motion.ul layout className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 sm:gap-x-8">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleItems.map((item) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: EASE_OUT }}
              className="flex min-w-0 items-center gap-3 border-b border-subtle-light pb-3"
            >
              <img
                src={item.iconSrc}
                alt=""
                aria-hidden="true"
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="h-7 w-7 shrink-0"
              />
              <span className="text-sm font-medium leading-tight md:text-[0.9375rem]">
                {item.name}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}

export default SoftwareGrid
