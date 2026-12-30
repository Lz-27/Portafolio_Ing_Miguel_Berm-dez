import { motion } from 'framer-motion'
import { aboutContent, getNavLabel } from '../../data/portfolioData'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/**
 * Sección «Hola!»: retrato vertical con marco negro grueso (único uso permitido
 * del marco de 5px, radio 0) a la izquierda y narrativa íntegra a la derecha en
 * retícula asimétrica de 12 columnas, cerrada con una ficha de datos clave
 * separada por líneas de 1px.
 */
export function About() {
  const { heading, paragraphs, portrait, highlights } = aboutContent

  return (
    <section
      id="hola"
      data-theme="light"
      aria-labelledby="about-title"
      className="scroll-mt-16 border-t border-subtle-light bg-canvas px-5 py-20 text-ink md:px-10 md:py-28"
    >
      <div className="grid gap-y-12 md:grid-cols-12 md:gap-x-10">
        <motion.figure
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="md:col-span-4 lg:col-span-5"
        >
          <div className="border-[length:var(--portrait-frame-width)] border-ink bg-canvas">
            <img
              src={portrait.src}
              alt={portrait.alt}
              loading="lazy"
              decoding="async"
              style={{ aspectRatio: portrait.aspectRatio }}
              className="h-auto w-full object-cover"
            />
          </div>
          {portrait.caption ? (
            <figcaption className="mt-3 font-numeric text-[0.6875rem] uppercase tracking-[0.2em] text-muted-light">
              {portrait.caption}
            </figcaption>
          ) : null}
        </motion.figure>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT }}
          className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7"
        >
          <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
            {getNavLabel('#hola')}
          </p>
          <h2
            id="about-title"
            className="mt-4 font-display text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.85] tracking-heading"
          >
            {heading}
          </h2>

          <div className="mt-8 max-w-[62ch] space-y-5 text-base font-light leading-relaxed md:text-lg md:leading-[1.65]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-12 border-t border-ink">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="grid gap-x-6 gap-y-1 border-b border-subtle-light py-4 lg:grid-cols-[9.5rem_1fr]"
              >
                <dt className="font-numeric text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-muted-light lg:pt-1">
                  {item.label}
                </dt>
                <dd className="text-sm font-medium leading-snug md:text-base">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}

export default About
