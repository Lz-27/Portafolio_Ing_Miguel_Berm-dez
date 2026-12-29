import {
  disciplines,
  formatPieceCount,
  getDisciplineProjectCount,
  getProjectsByDiscipline,
  siteConfig,
} from './data/portfolioData'

/**
 * Shell temporal de la Fase 1: valida que el modelo de datos, los tokens y los
 * assets compilan juntos. Se sustituirá por la composición editorial completa
 * en las fases 2–4 del plan de desarrollo.
 */
export default function App() {
  return (
    <main id="inicio" className="min-h-svh bg-canvas text-ink">
      <header className="flex items-center justify-between gap-4 border-b border-subtle-light px-5 py-4 md:px-10">
        <span className="font-display text-lg font-extrabold tracking-heading">
          {siteConfig.brand}
        </span>
        {siteConfig.contact.email ? (
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-numeric text-xs text-muted-light transition-colors hover:text-ink"
          >
            {siteConfig.contact.email}
          </a>
        ) : null}
      </header>

      <section className="px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16">
        <h1 className="font-display text-[clamp(3.25rem,15.2vw,15rem)] font-black leading-[0.8] tracking-display">
          {siteConfig.heroTitle}
        </h1>
        <div className="mt-8 grid gap-4 border-t border-ink pt-5 md:grid-cols-2">
          <p className="max-w-md text-sm font-light md:text-base">{siteConfig.name}</p>
          <p className="max-w-md text-sm font-light text-muted-light md:justify-self-end md:text-right md:text-base">
            {siteConfig.role}
          </p>
        </div>
      </section>

      <section className="border-t border-subtle-light px-5 py-10 md:px-10">
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {disciplines.map((discipline) => (
            <li key={discipline.id} className="border-t border-subtle-light pt-4">
              <div className="flex items-baseline justify-between font-numeric text-xs text-muted-light">
                <span>{discipline.number}</span>
                <span>{formatPieceCount(getDisciplineProjectCount(discipline.id))}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-heading md:text-3xl">
                {discipline.title}
              </h2>
              <p className="mt-2 text-sm text-muted-light">{discipline.subtitle}</p>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-light">
                {getProjectsByDiscipline(discipline.id).map((project) => (
                  <li key={project.id}>{project.title}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
