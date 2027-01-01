import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, CircleAlert, Copy } from 'lucide-react'
import { footerContent, siteConfig } from '../../data/portfolioData'
import type { SocialLink } from '../../types/portfolio'
import { CurvedArrow } from '../ui/CurvedArrow'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Tiempo que permanece visible el toast de confirmación (ms). */
const TOAST_DURATION = 3200

type ToastStatus = 'copied' | 'error'

interface ToastState {
  id: number
  status: ToastStatus
  message: string
}

/**
 * Copia texto al portapapeles con `navigator.clipboard` y, si no está
 * disponible o falla (contexto inseguro, permisos denegados), recurre a un
 * `<textarea>` temporal + `document.execCommand('copy')`, devolviendo siempre
 * el foco al disparador.
 */
async function copyToClipboard(value: string, trigger: HTMLElement | null): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    /* continúa con el fallback */
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = value
    textarea.setAttribute('readonly', '')
    textarea.setAttribute('aria-hidden', 'true')
    textarea.tabIndex = -1
    textarea.style.position = 'fixed'
    textarea.style.top = '0'
    textarea.style.left = '0'
    textarea.style.width = '1px'
    textarea.style.height = '1px'
    textarea.style.padding = '0'
    textarea.style.border = 'none'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'

    document.body.appendChild(textarea)
    textarea.focus({ preventScroll: true })
    textarea.select()
    textarea.setSelectionRange(0, value.length)

    const copied = document.execCommand('copy')
    textarea.remove()
    return copied
  } catch {
    return false
  } finally {
    trigger?.focus({ preventScroll: true })
  }
}

/**
 * Footer de contacto: bloque negro `#000000` de cierre a gran escala
 * (`min-h` generoso, `data-theme="dark"` para invertir Navbar y progreso).
 *
 * - Titular monumental («¿Hablamos?») con la flecha curva animada al hover.
 * - Email configurable con copia en un clic y toast monocromático propio
 *   (`role="status"` + `aria-live="polite"`), con fallback sin Clipboard API.
 * - Teléfono, ubicación y redes externas leídas de `siteConfig.contact`; los
 *   enlaces nulos se omiten limpiamente. Los externos usan
 *   `rel="noopener noreferrer"`.
 * - Crédito de copyright y enlace «Volver arriba».
 *
 * Se oculta en impresión (`data-print-hide`) para mantener limpio el CV.
 */
export function Footer() {
  const { contact, ui } = siteConfig
  const copy = footerContent
  const shouldReduceMotion = useReducedMotion()

  const [toast, setToast] = useState<ToastState | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const toastIdRef = useRef(0)
  const copyButtonRef = useRef<HTMLButtonElement>(null)

  const copied = toast?.status === 'copied'

  const socialLinks: SocialLink[] = [contact.linkedin, contact.behance, contact.instagram].filter(
    (link): link is SocialLink => link !== null,
  )

  useEffect(
    () => () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    },
    [],
  )

  const showToast = useCallback((status: ToastStatus, message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }

    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, status, message })
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, TOAST_DURATION)
  }, [])

  const handleCopyEmail = useCallback(async () => {
    if (!contact.email) {
      return
    }

    const ok = await copyToClipboard(contact.email, copyButtonRef.current)
    if (ok) {
      showToast('copied', ui.emailCopied)
    } else {
      showToast('error', ui.copyEmailError)
    }
  }, [contact.email, showToast, ui.copyEmailError, ui.emailCopied])

  return (
    <footer
      id="contacto"
      data-theme="dark"
      data-print-hide
      aria-labelledby="contacto-title"
      className="scroll-mt-16 border-t border-subtle-dark bg-ink text-canvas"
    >
      <div className="flex min-h-[82svh] flex-col justify-between px-5 pb-8 pt-14 md:min-h-[86svh] md:px-10 md:pb-10 md:pt-20">
        <div>
          <motion.div initial="rest" animate="rest" whileHover="hover">
            <div className="flex items-center justify-between gap-6 border-b border-subtle-dark pb-5">
              <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-dark">
                {copy.eyebrow}
              </p>
              <CurvedArrow size={20} strokeWidth={3} className="shrink-0 text-canvas" />
            </div>

            <motion.h2
              id="contacto-title"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="mt-8 font-display text-[clamp(2.75rem,13.5vw,13rem)] font-black leading-[0.84] tracking-display md:mt-12"
            >
              {copy.heading}
            </motion.h2>

            <p className="mt-6 max-w-[46ch] text-base font-light leading-relaxed text-muted-dark md:mt-8 md:text-lg">
              {copy.description}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-subtle-dark pt-8 md:mt-16 md:grid-cols-12 md:pt-10">
            {/* Email + copia en un clic */}
            <div className="md:col-span-7 lg:col-span-8">
              {contact.email ? (
                <>
                  <p className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.2em] text-muted-dark">
                    {copy.emailLabel}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-3 inline-block max-w-full break-words font-display text-[clamp(1.5rem,3.6vw,3.25rem)] font-extrabold leading-[1.05] tracking-heading underline decoration-1 underline-offset-[0.2em] transition-colors duration-200 hover:text-muted-dark"
                  >
                    {contact.email}
                  </a>
                  <div className="mt-6">
                    <button
                      ref={copyButtonRef}
                      type="button"
                      onClick={() => {
                        void handleCopyEmail()
                      }}
                      className="inline-flex items-center gap-2.5 border border-canvas px-4 py-3 font-numeric text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink"
                    >
                      {copied ? (
                        <Check size={15} strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                      )}
                      {copied ? ui.emailCopied : ui.copyEmail}
                    </button>
                  </div>
                </>
              ) : null}
            </div>

            {/* Ficha de contacto + redes */}
            <div className="md:col-span-5 lg:col-span-4">
              <dl className="border-t border-subtle-dark">
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-subtle-dark py-3">
                  <dt className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-dark">
                    {copy.locationLabel}
                  </dt>
                  <dd className="text-sm font-medium leading-snug">{contact.location}</dd>
                </div>

                {contact.phone ? (
                  <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-subtle-dark py-3">
                    <dt className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-dark">
                      {copy.phoneLabel}
                    </dt>
                    <dd className="text-sm font-medium leading-snug">
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                        className="underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-muted-dark"
                      >
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>

              {socialLinks.length ? (
                <nav aria-label={ui.socialNavLabel} className="mt-8">
                  <p className="font-numeric text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted-dark">
                    {copy.socialLabel}
                  </p>
                  <ul className="mt-3 border-t border-subtle-dark">
                    {socialLinks.map((link) => (
                      <li key={link.label} className="border-b border-subtle-dark">
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 py-3 text-sm font-medium transition-colors duration-200 hover:text-muted-dark"
                        >
                          {link.label}
                          <span className="inline-flex items-center gap-2 font-numeric text-[0.625rem] uppercase tracking-[0.18em] text-muted-dark transition-colors duration-200 group-hover:text-canvas">
                            {link.handle ? <span>{link.handle}</span> : null}
                            <ArrowUpRight
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden="true"
                              className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                            <span className="sr-only">({ui.opensInNewTab})</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </div>
        </div>

        {/* Pie: crédito + volver arriba */}
        <div className="mt-14 flex flex-col gap-4 border-t border-subtle-dark pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <p className="text-xs font-light leading-relaxed text-muted-dark">{copy.credit}</p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 self-start py-1 font-numeric text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-canvas transition-colors duration-200 hover:text-muted-dark sm:self-auto"
          >
            {ui.backToTop}
            <ArrowUp
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      {/* Toast monocromático: región viva siempre montada para lectores de pantalla */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        data-print-hide
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-5"
      >
        <AnimatePresence mode="wait">
          {toast ? (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: EASE_OUT }}
              className="flex max-w-full items-center gap-2.5 border border-ink bg-canvas px-4 py-3 text-ink"
            >
              {toast.status === 'copied' ? (
                <Check size={15} strokeWidth={2} aria-hidden="true" className="shrink-0" />
              ) : (
                <CircleAlert size={15} strokeWidth={2} aria-hidden="true" className="shrink-0" />
              )}
              <span className="font-numeric text-[0.6875rem] font-medium uppercase leading-snug tracking-[0.16em]">
                {toast.message}
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </footer>
  )
}

export default Footer
