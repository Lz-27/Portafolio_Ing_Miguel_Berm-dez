import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { siteConfig } from '../../data/portfolioData'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Portada editorial: el titular `Portafolio` ocupa todo el ancho útil
 * (`clamp()` calibrado de 320px a 1920px) con las sub-etiquetas de autor y
 * titulación justo debajo, tal y como aparecen en la lámina original.
 *
 * La entrada es un ascenso contenido desde debajo de la línea base (sin rebote)
 * y el titular tiene un parallax tipográfico muy leve ligado al scroll.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 72])
  const metaOpacity = useTransform(scrollYProgress, [0, 0.6], [1, shouldReduceMotion ? 1 : 0.25])

  const entrance = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_OUT },
  })

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-theme="light"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-canvas px-5 pb-16 pt-24 text-ink [container-type:inline-size] md:px-10 md:pb-20"
    >
      <motion.div style={{ y: titleY }}>
        <div className="overflow-hidden py-[0.14em] -my-[0.14em]">
          <motion.h1
            id="hero-title"
            initial={shouldReduceMotion ? false : { opacity: 0, y: '140%' }}
            animate={{ opacity: 1, y: '0%' }}
            transition={{ duration: 1.05, ease: EASE_OUT }}
            className="hero-display whitespace-nowrap font-display font-black leading-[0.82] tracking-display"
          >
            {siteConfig.heroTitle}
          </motion.h1>
        </div>

        <motion.div
          style={{ opacity: metaOpacity }}
          className="mt-5 flex flex-col gap-1.5 text-sm font-light leading-snug sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 md:mt-7 md:text-base"
        >
          <motion.p {...entrance(0.45)} className="max-w-md">
            {siteConfig.name}
          </motion.p>
          <motion.p {...entrance(0.55)} className="max-w-md sm:text-right">
            {siteConfig.role}
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
