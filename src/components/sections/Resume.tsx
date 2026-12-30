import { motion } from 'framer-motion'
import { Download, Printer } from 'lucide-react'
import { getNavLabel, resume, siteConfig } from '../../data/portfolioData'
import type { CourseEntry } from '../../types/portfolio'
import { SoftwareGrid } from '../ui/SoftwareGrid'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

/** Agrupa cursos y eventos por entidad organizadora conservando el orden de origen. */
function groupCourses(courses: CourseEntry[]): { provider: string; items: CourseEntry[] }[] {
  const groups: { provider: string; items: CourseEntry[] }[] = []

  for (const course of courses) {
    const group = groups.find((item) => item.provider === course.provider)
    if (group) {
      group.items.push(course)
    } else {
      groups.push({ provider: course.provider, items: [course] })
    }
  }

  return groups
}

const courseGroups = groupCourses(resume.courses)

const blockHeadingClass =
  'border-t border-ink pb-1 pt-3 font-display text-xl font-extrabold leading-none tracking-heading md:text-2xl'

const entryRowClass =
  'grid gap-x-6 gap-y-1 border-b border-subtle-light py-4 sm:grid-cols-[7.5rem_1fr]'

/**
 * Currículum en dos columnas sobre blanco, con líneas de 1px estilo ficha
 * técnica: Educación, Experiencia laboral y Software (filtrable) a la izquierda;
 * Idiomas, Cursos y Habilidades a la derecha. Incluye el botón dual de descarga
 * (cuando `cvPdfUrl` exista) e impresión del CV.
 */
export function Resume() {
  const { headings, education, experience, softwareFilters, software, languages, skillGroups } =
    resume
  const { ui, cvPdfUrl } = siteConfig

  return (
    <section
      id="cv"
      data-theme="light"
      aria-labelledby="resume-title"
      className="scroll-mt-16 border-t border-subtle-light bg-canvas px-5 py-20 text-ink md:px-10 md:py-28"
    >
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="flex flex-col gap-8 border-b border-ink pb-8 md:flex-row md:items-end md:justify-between md:gap-10"
      >
        <div>
          <p className="font-numeric text-xs font-medium uppercase tracking-[0.2em] text-muted-light">
            {getNavLabel('#cv')}
          </p>
          <h2
            id="resume-title"
            className="mt-4 font-display text-[clamp(3.25rem,7.5vw,7rem)] font-black leading-[0.85] tracking-heading"
          >
            {headings.title}
          </h2>
        </div>

        <div data-print-hide className="flex flex-wrap items-center gap-3">
          {cvPdfUrl ? (
            <a
              href={cvPdfUrl}
              download
              className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 font-numeric text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:bg-ink hover:text-canvas"
            >
              {ui.downloadCv}
              <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => window.print()}
            title={ui.printCv}
            className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 font-numeric text-xs font-medium uppercase tracking-[0.16em] text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink"
          >
            {ui.printCvLabel}
            <Printer size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      <div className="mt-12 grid gap-x-10 gap-y-14 lg:grid-cols-12">
        {/* Columna izquierda */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="space-y-12 lg:col-span-7"
        >
          <div>
            <h3 className={blockHeadingClass}>{headings.education}</h3>
            <ul>
              {education.map((entry) => (
                <li key={entry.id} className={entryRowClass}>
                  <span className="font-numeric text-sm text-muted-light">{entry.period}</span>
                  <div>
                    <p className="text-base font-medium leading-snug">{entry.degree}</p>
                    <p className="mt-1 text-sm text-muted-light">
                      {entry.institution}
                      {entry.grade
                        ? ` · ${headings.gradeLabel}: ${entry.grade}`
                        : null}
                    </p>
                    {entry.distinctions?.length ? (
                      <ul className="mt-2.5 space-y-1.5">
                        {entry.distinctions.map((distinction) => (
                          <li
                            key={distinction}
                            className="flex gap-2 text-sm font-light leading-snug"
                          >
                            <span aria-hidden="true" className="text-muted-light">
                              —
                            </span>
                            <span>{distinction}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={blockHeadingClass}>{headings.experience}</h3>
            <ul>
              {experience.map((entry) => (
                <li key={entry.id} className={entryRowClass}>
                  <span className="font-numeric text-sm text-muted-light">{entry.period}</span>
                  <div>
                    <p className="text-base font-medium leading-snug">{entry.company}</p>
                    <p className="mt-1 text-sm text-muted-light">{entry.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={blockHeadingClass}>{headings.software}</h3>
            <SoftwareGrid
              items={software}
              filters={softwareFilters}
              filterLabel={ui.softwareFilterLabel}
              className="pt-4"
            />
          </div>
        </motion.div>

        {/* Columna derecha */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT }}
          className="space-y-12 lg:col-span-5"
        >
          <div>
            <h3 className={blockHeadingClass}>{headings.languages}</h3>
            <ul>
              {languages.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-baseline justify-between gap-4 border-b border-subtle-light py-3"
                >
                  <span className="text-sm font-medium md:text-base">{entry.language}</span>
                  <span className="text-sm text-muted-light">{entry.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={blockHeadingClass}>{headings.courses}</h3>
            <ul>
              {courseGroups.map((group) => (
                <li key={group.provider} className="border-b border-subtle-light py-3.5">
                  <p className="text-sm font-medium md:text-base">{group.provider}</p>
                  <ul className="mt-1.5 space-y-1">
                    {group.items.map((course) => (
                      <li key={course.id} className="text-sm font-light leading-snug text-muted-light">
                        {course.title}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={blockHeadingClass}>{headings.skills}</h3>
            <div className="grid grid-cols-2 gap-x-6 sm:gap-x-10">
              {skillGroups.map((group) => (
                <div key={group.id} className="border-b border-subtle-light py-3.5">
                  <p className="text-sm font-medium md:text-base">{group.title}</p>
                  <ul className="mt-1.5 space-y-1">
                    {group.skills.map((skill) => (
                      <li key={skill} className="text-sm font-light leading-snug text-muted-light">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume
