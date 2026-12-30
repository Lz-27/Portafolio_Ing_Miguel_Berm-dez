import { useEffect, useState } from 'react'

/**
 * Tema de la sección que ocupa la parte superior del viewport.
 * `light` = fondo blanco / texto negro · `dark` = fondo negro / texto blanco.
 */
export type Theme = 'light' | 'dark'

const THEME_SELECTOR = '[data-theme]'

function parseTheme(value: string | undefined): Theme | null {
  return value === 'light' || value === 'dark' ? value : null
}

/**
 * Detecta si la línea de sondeo (bajo el header) está sobre una sección clara
 * u oscura. Las secciones se marcan con `data-theme="light" | "dark"`.
 *
 * Usa `IntersectionObserver` con un `rootMargin` que reduce el viewport a una
 * banda de 1px a la altura de `probeOffset`, de modo que el cambio se dispara
 * justo cuando un borde de sección cruza el header. Un `requestAnimationFrame`
 * resuelve el tema a partir de la geometría real para evitar ambigüedad en los
 * límites entre secciones.
 */
export function useActiveTheme(probeOffset = 72): Theme {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return
    }

    let frame = 0

    const getSections = (): HTMLElement[] =>
      Array.from(document.querySelectorAll<HTMLElement>(THEME_SELECTOR))

    const depthOf = (element: HTMLElement): number => {
      let depth = 0
      let current = element.parentElement
      while (current) {
        depth += 1
        current = current.parentElement
      }
      return depth
    }

    const resolveTheme = () => {
      frame = 0
      const sections = getSections()
      let active: HTMLElement | undefined
      let activeDepth = -1
      let activeTop = Number.NEGATIVE_INFINITY

      for (const section of sections) {
        const rect = section.getBoundingClientRect()
        const containsProbe = rect.top <= probeOffset && rect.bottom > probeOffset
        if (!containsProbe) {
          continue
        }
        // Si hay secciones anidadas con distinto tema (p. ej. una banda negra
        // dentro de una sección clara), gana siempre la más profunda.
        const depth = depthOf(section)
        if (depth > activeDepth) {
          active = section
          activeDepth = depth
          activeTop = rect.top
        }
      }

      if (!active) {
        // Ninguna sección cruza la línea: usar la última que quedó por encima.
        for (const section of sections) {
          const top = section.getBoundingClientRect().top
          if (top > probeOffset) {
            continue
          }
          const depth = depthOf(section)
          if (top > activeTop || (top === activeTop && depth > activeDepth)) {
            active = section
            activeTop = top
            activeDepth = depth
          }
        }
      }

      const next = parseTheme(active?.dataset.theme)
      if (next) {
        setTheme(next)
      }
    }

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(resolveTheme)
      }
    }

    const observer = new IntersectionObserver(schedule, {
      rootMargin: `-${probeOffset}px 0px -${Math.max(0, window.innerHeight - probeOffset - 1)}px 0px`,
      threshold: 0,
    })

    const observeSections = () => {
      observer.disconnect()
      for (const section of getSections()) {
        observer.observe(section)
      }
      schedule()
    }

    const mutationObserver = new MutationObserver(observeSections)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('resize', observeSections, { passive: true })
    observeSections()

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('resize', observeSections)
      if (frame !== 0) {
        window.cancelAnimationFrame(frame)
      }
    }
  }, [probeOffset])

  return theme
}

export default useActiveTheme
