import { useEffect, useRef, type MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { X } from 'lucide-react'
import { aboutContent, disciplines, siteConfig } from '../../data/portfolioData'
import { CurvedArrow } from '../ui/CurvedArrow'

export interface IndexOverlayProps {
  open: boolean
  onClose: () => void
  /** Se invoca antes de cerrar y desplazar, para preparar el destino (p. ej. quitar filtros). */
  onNavigate?: (href: `#${string}`) => void
}

interface OverlayLink {
  href: `#${string}`
  label: string
  meta?: string
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Construye el índice a partir de la fuente única de verdad (sin texto duplicado). */
function buildOverlayLinks(): OverlayLink[] {
  const cvItem = siteConfig.navItems.find((item) => item.href === '#cv')
  const contactItem = siteConfig.navItems.find((item) => item.href === '#contacto')

  return [
    { href: '#hola', label: aboutContent.heading },
    ...(cvItem ? [{ href: cvItem.href, label: cvItem.label }] : []),
    ...disciplines.map((discipline) => ({
      href: `#${discipline.anchorId}` as const,
      label: discipline.title,
      meta: discipline.number,
    })),
    ...(contactItem ? [{ href: contactItem.href, label: contactItem.label }] : []),
  ]
}

/**
 * Menú editorial a pantalla completa sobre negro. Accesible por teclado:
 * `role="dialog"`, trampa de foco, cierre con `ESC`, clic en el fondo o botón
 * de cierre, bloqueo del scroll de fondo y retorno del foco al disparador.
 */
export function IndexOverlay({ open, onClose, onNavigate }: IndexOverlayProps) {
  const shouldReduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const links = buildOverlayLinks()

  /* Bloqueo de scroll + retorno de foco al cerrar */
  useEffect(() => {
    if (!open) {
      return
    }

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
  }, [open])

  /* Foco inicial en el botón de cierre */
  useEffect(() => {
    if (!open) {
      return
    }

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [open])

  /* ESC para cerrar + trampa de foco con Tab / Shift+Tab */
  useEffect(() => {
    if (!open) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const dialog = dialogRef.current
      if (!dialog) {
        return
      }

      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null)

      if (focusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || !(active instanceof Node && dialog.contains(active))) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !(active instanceof Node && dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  /* Cierre al pulsar zonas vacías del fondo */
  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  /* Navega al ancla cuando el overlay ya se ha cerrado y el scroll está libre */
  const handleNavigate = (href: `#${string}`) => {
    onNavigate?.(href)
    onClose()

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(href)
        if (!target) {
          return
        }
        target.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
        window.history.replaceState(null, '', href)
      })
    })
  }

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.045,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const { contact, ui, brand, name } = siteConfig

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="index-overlay"
          id="index-overlay"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="index-overlay-title"
          data-print-hide
          className="scrollbar-editorial fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-ink text-canvas"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleBackdropClick}
        >
          <motion.div
            className="flex min-h-full flex-col"
            variants={containerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="show"
            onClick={handleBackdropClick}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-subtle-dark px-5 md:px-10">
              <span className="font-display text-xl font-black leading-none tracking-heading">
                {brand}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 py-1 font-numeric text-xs uppercase tracking-[0.16em] text-canvas transition-colors duration-200 hover:text-muted-dark"
              >
                {ui.closeIndex}
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div
              className="grid flex-1 gap-10 px-5 py-8 md:grid-cols-12 md:gap-8 md:px-10 md:py-10"
              onClick={handleBackdropClick}
            >
              <motion.div
                variants={itemVariants}
                className="flex flex-col justify-between gap-10 md:col-span-4"
              >
                <div>
                  <h2
                    id="index-overlay-title"
                    className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-dark"
                  >
                    {ui.indexLabel}
                  </h2>
                  <p className="mt-5 max-w-[22ch] font-display text-3xl font-bold leading-[1.02] tracking-heading md:text-4xl">
                    {name}
                  </p>
                </div>

                <address className="hidden space-y-1 text-sm not-italic text-muted-dark md:block">
                  <p>{contact.location}</p>
                  {contact.email ? (
                    <p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="transition-colors duration-200 hover:text-canvas"
                      >
                        {contact.email}
                      </a>
                    </p>
                  ) : null}
                  {contact.instagram ? (
                    <p>
                      <a
                        href={contact.instagram.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-200 hover:text-canvas"
                      >
                        {contact.instagram.handle ?? contact.instagram.label}
                      </a>
                    </p>
                  ) : null}
                </address>
              </motion.div>

              <motion.nav
                aria-label={ui.indexOverlayNav}
                variants={itemVariants}
                className="md:col-span-8"
              >
                <ul className="border-t border-subtle-dark">
                  {links.map((link) => (
                    <motion.li
                      key={link.href}
                      variants={itemVariants}
                      className="border-b border-subtle-dark"
                    >
                      <motion.a
                        href={link.href}
                        onClick={(event) => {
                          event.preventDefault()
                          handleNavigate(link.href)
                        }}
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        whileFocus="hover"
                        className="flex items-baseline gap-4 py-4 md:gap-6 md:py-5"
                      >
                        <span className="w-7 shrink-0 font-numeric text-xs text-muted-dark md:w-10 md:text-sm">
                          {link.meta ?? ''}
                        </span>
                        <span className="flex-1 font-display text-[clamp(1.75rem,4.4vw,3.75rem)] font-extrabold leading-[0.95] tracking-heading">
                          {link.label}
                        </span>
                        <CurvedArrow
                          size={18}
                          strokeWidth={3}
                          effect="nudge"
                          className="shrink-0 self-center"
                        />
                      </motion.a>
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default IndexOverlay
