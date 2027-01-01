import { ArrowUpRight, Menu, Printer } from 'lucide-react'
import { siteConfig } from '../../data/portfolioData'
import type { Theme } from '../../hooks/useActiveTheme'

export interface NavbarProps {
  /** Tema de la sección bajo el header; invierte colores con transición suave. */
  theme?: Theme
  onOpenIndex: () => void
  indexOpen?: boolean
}

/**
 * Header fijo y monocromático. Se invierte automáticamente al cruzar secciones
 * oscuras (`data-theme="dark"`) gracias a `useActiveTheme`.
 *
 * - Marca `MBV.` a la izquierda.
 * - Enlaces compactos en escritorio (`lg+`).
 * - Disparador `Índice` (abre `IndexOverlay`) siempre visible.
 * - `CV PDF`: descarga directa si `siteConfig.cvPdfUrl` existe; mientras tanto
 *   ofrece imprimir/guardar el CV como PDF con `window.print()`.
 */
export function Navbar({ theme = 'light', onOpenIndex, indexOpen = false }: NavbarProps) {
  const isDark = theme === 'dark'
  const { ui, navItems, brand, cvPdfUrl } = siteConfig

  const linkClass = `inline-flex items-center px-1.5 py-1 text-sm font-medium transition-colors duration-200 ${
    isDark ? 'text-muted-dark hover:text-canvas' : 'text-muted-light hover:text-ink'
  }`

  const controlClass = `inline-flex items-center gap-1.5 py-1 font-numeric text-xs uppercase tracking-[0.16em] transition-colors duration-200 ${
    isDark ? 'text-canvas hover:text-muted-dark' : 'text-ink hover:text-muted-light'
  }`

  const cvControl = cvPdfUrl ? (
    <a
      href={cvPdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={controlClass}
      data-print-hide
    >
      {ui.cvPdf}
      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
    </a>
  ) : (
    <button
      type="button"
      onClick={() => window.print()}
      title={ui.printCv}
      className={controlClass}
      data-print-hide
    >
      {ui.cvPdf}
      <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
    </button>
  )

  return (
    <header
      data-print-hide
      data-nav-theme={theme}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isDark ? 'border-subtle-dark bg-ink text-canvas' : 'border-subtle-light bg-canvas text-ink'
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-4 px-5 md:px-10">
        <a
          href="#inicio"
          aria-label={ui.brandHome}
          className="inline-block py-1 font-display text-xl font-black leading-none tracking-heading"
        >
          {brand}
        </a>

        <nav aria-label={ui.primaryNav} className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 sm:gap-6">
          <button
            type="button"
            onClick={onOpenIndex}
            aria-haspopup="dialog"
            aria-expanded={indexOpen}
            aria-controls={indexOpen ? 'index-overlay' : undefined}
            aria-label={indexOpen ? ui.closeIndex : ui.openIndex}
            className={controlClass}
            data-print-hide
          >
            <Menu size={15} strokeWidth={1.75} aria-hidden="true" />
            {ui.indexLabel}
          </button>

          <span
            aria-hidden="true"
            className={`hidden h-4 w-px sm:block ${isDark ? 'bg-subtle-dark' : 'bg-subtle-light'}`}
          />

          <span className="hidden sm:inline-flex">{cvControl}</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
