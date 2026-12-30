import { motion } from 'framer-motion'
import { CurvedArrow } from '../ui/CurvedArrow'

export interface ChapterDividerProps {
  /** Ancla HTML del capítulo (sin '#'). */
  id?: string
  /** Número editorial del capítulo: '01' | '02' | '03'. */
  number: string
  title: string
  subtitle?: string
  /** Contador dinámico ya formateado, p. ej. `formatPieceCount(3)` → «3 piezas». */
  countLabel?: string
}

/**
 * Banda negra a ancho completo que abre cada disciplina. Marca `data-theme="dark"`
 * para que `Navbar` y `ReadingProgress` se inviertan al cruzarla.
 *
 * La flecha curva hereda el estado `hover` del contenedor: cualquier hover sobre
 * la banda produce un desplazamiento horizontal sutil (desactivado con
 * `prefers-reduced-motion`).
 */
export function ChapterDivider({
  id,
  number,
  title,
  subtitle,
  countLabel,
}: ChapterDividerProps) {
  const titleId = id ? `${id}-title` : undefined

  return (
    <div
      id={id}
      data-theme="dark"
      className="scroll-mt-16 border-y border-subtle-dark bg-ink text-canvas"
    >
      <motion.div
        initial="rest"
        animate="rest"
        whileHover="hover"
        className="px-5 pb-10 pt-8 md:px-10 md:pb-14 md:pt-10"
      >
        <div className="flex items-center justify-between gap-6 border-b border-subtle-dark pb-5">
          <span className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-dark">
            {countLabel ?? ''}
          </span>
          <CurvedArrow size={20} strokeWidth={3} className="shrink-0 text-canvas" />
        </div>

        <div className="mt-8 grid gap-x-8 gap-y-6 md:mt-12 md:grid-cols-12 md:items-end">
          <span
            aria-hidden="true"
            className="font-display font-numeric text-[clamp(4rem,10vw,9rem)] font-black leading-[0.78] tracking-display text-muted-dark md:col-span-3"
          >
            {number}
          </span>

          <div className="md:col-span-9">
            <h2
              id={titleId}
              className="font-display text-[clamp(2.5rem,6.4vw,6.5rem)] font-black leading-[0.86] tracking-heading"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-6 max-w-[46ch] text-base font-light text-muted-dark md:text-lg">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ChapterDivider
