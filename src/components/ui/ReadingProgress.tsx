import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import type { Theme } from '../../hooks/useActiveTheme'

export interface ReadingProgressProps {
  /** Tema de la sección bajo el header: invierte el color de la barra. */
  theme?: Theme
}

/**
 * Barra de progreso de lectura de 2px fija en el borde superior.
 * Se impulsa con `useScroll` + `useSpring` (sin spring si el usuario pide
 * movimiento reducido) y cambia de color según el tema activo.
 */
export function ReadingProgress({ theme = 'light' }: ReadingProgressProps) {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  })
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      data-print-hide
      className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left transition-colors duration-300 ${
        theme === 'dark' ? 'bg-canvas' : 'bg-ink'
      }`}
      style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
    />
  )
}

export default ReadingProgress
