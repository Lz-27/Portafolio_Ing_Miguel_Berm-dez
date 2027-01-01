import { motion, useReducedMotion } from 'framer-motion'
import { siteConfig } from '../../data/portfolioData'
import type { Discipline, DisciplineFilterValue } from '../../types/portfolio'

export interface DisciplineFilterProps {
  disciplines: Discipline[]
  /** Disciplina aislada o `'all'` para mostrar el catálogo completo. */
  active: DisciplineFilterValue
  /** Contador dinámico ya formateado, p. ej. `formatPieceCount(13)` → «13 piezas». */
  countLabel?: string
  onChange: (value: DisciplineFilterValue) => void
  className?: string
}

const PILL_LAYOUT_ID = 'discipline-filter-pill'

interface FilterOption {
  id: DisciplineFilterValue
  fullLabel: string
  shortLabel: string
}

/**
 * Barra monocromática de filtrado rápido de disciplinas (`Todas` / `01 3D` /
 * `02 Producto` / `03 Gráfico`). Cada opción es un botón con `aria-pressed`:
 * aislar una disciplina deja visible solo su capítulo sin salir del hilo
 * editorial. El fondo negro activo se desliza con `layoutId` y se desactiva
 * con `prefers-reduced-motion`.
 *
 * En pantallas muy estrechas se muestran las etiquetas cortas (`3D`,
 * `Producto`, `Gráfico`) para que las cuatro opciones quepan en una fila; el
 * nombre accesible conserva siempre el número de capítulo.
 */
export function DisciplineFilter({
  disciplines,
  active,
  countLabel,
  onChange,
  className,
}: DisciplineFilterProps) {
  const { ui } = siteConfig
  const shouldReduceMotion = useReducedMotion()

  const options: FilterOption[] = [
    {
      id: 'all',
      fullLabel: ui.disciplineFilterAll,
      shortLabel: ui.disciplineFilterAll,
    },
    ...disciplines.map((discipline) => ({
      id: discipline.id,
      fullLabel: `${discipline.number} ${discipline.filterLabel}`,
      shortLabel: discipline.filterLabel,
    })),
  ]

  return (
    <div
      className={`flex h-12 items-center justify-between gap-4 border-y border-ink bg-canvas px-5 text-ink md:px-10 ${
        className ?? ''
      }`}
    >
      <div
        role="group"
        aria-label={ui.disciplineFilterLabel}
        className="-mx-1 flex min-w-0 items-center gap-0.5 overflow-x-auto px-1 py-1 sm:gap-1"
      >
        {options.map((option) => {
          const isActive = option.id === active

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              aria-label={option.fullLabel}
              onClick={() => onChange(option.id)}
              className={`relative isolate shrink-0 whitespace-nowrap px-2 py-1.5 font-numeric text-[0.625rem] font-medium uppercase tracking-[0.14em] transition-colors duration-200 sm:px-3.5 sm:text-[0.6875rem] sm:tracking-[0.16em] ${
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
              <span className="sm:hidden">{option.shortLabel}</span>
              <span className="hidden sm:inline">{option.fullLabel}</span>
            </button>
          )
        })}
      </div>

      {countLabel ? (
        <span
          aria-live="polite"
          className="hidden shrink-0 font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-light sm:block"
        >
          {countLabel}
        </span>
      ) : null}
    </div>
  )
}

export default DisciplineFilter
