import { motion, useReducedMotion, type Variants } from 'framer-motion'

/**
 * Flecha curva de marca — trazo fino monocromático fiel a las láminas originales:
 * asta horizontal y dos barbas cóncavas que convergen en la punta.
 *
 * Hereda el color con `currentColor`. La animación se activa al pasar el cursor
 * sobre la propia flecha o sobre cualquier ancestro `motion` con
 * `initial="rest" animate="rest" whileHover="hover"` (propagación de variantes).
 */

export type CurvedArrowDirection = 'right' | 'left'
export type CurvedArrowEffect = 'nudge' | 'draw' | 'none'

export interface CurvedArrowProps {
  /** Altura en píxeles; la anchura es siempre el doble (viewBox 96×48). */
  size?: number
  strokeWidth?: number
  direction?: CurvedArrowDirection
  /** `nudge`: desplazamiento horizontal · `draw`: redibujado del trazo · `none`: estática. */
  effect?: CurvedArrowEffect
  className?: string
  /** Si se indica, la flecha se expone como imagen accesible; si no, es decorativa. */
  label?: string
}

const ARROW_PATH = 'M3 24 H92 M55 5 C57.5 15.5 71 21 92 24 M55 43 C57.5 32.5 71 27 92 24'

export function CurvedArrow({
  size = 24,
  strokeWidth = 3,
  direction = 'right',
  effect = 'nudge',
  className,
  label,
}: CurvedArrowProps) {
  const shouldReduceMotion = useReducedMotion()
  const animated = effect !== 'none' && !shouldReduceMotion
  const nudge = direction === 'left' ? -8 : 8

  const svgVariants: Variants | undefined =
    animated && effect === 'nudge'
      ? { rest: { x: 0 }, hover: { x: nudge, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } } }
      : undefined

  const pathVariants: Variants | undefined =
    animated && effect === 'draw'
      ? {
          rest: { pathLength: 1 },
          hover: {
            pathLength: [0, 1],
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
          },
        }
      : undefined

  const accessibleProps = label
    ? { role: 'img' as const, 'aria-label': label }
    : { 'aria-hidden': true as const }

  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 96 48"
      width={size * 2}
      height={size}
      fill="none"
      focusable="false"
      className={className}
      variants={svgVariants}
      whileHover={animated ? 'hover' : undefined}
      {...accessibleProps}
    >
      <g transform={direction === 'left' ? 'rotate(180 48 24)' : undefined}>
        <motion.path
          d={ARROW_PATH}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="square"
          strokeLinejoin="miter"
          variants={pathVariants}
        />
      </g>
    </motion.svg>
  )
}

export default CurvedArrow
