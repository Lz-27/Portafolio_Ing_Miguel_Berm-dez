import {
  formatPieceCount,
  getDisciplineById,
  getProjectsByDiscipline,
} from '../../data/portfolioData'
import type { Project } from '../../types/portfolio'
import { WorkCard } from '../ui/WorkCard'
import { ChapterDivider } from './ChapterDivider'

export interface GraphicGalleryProps {
  onInspect: (project: Project, mediaIndex?: number) => void
}

/**
 * Capítulo 03 — Diseño Gráfico. Banda negra con el subtítulo «Carteles de
 * eventos y vídeos musicales» y retícula limpia de 1 / 2 / 3 columnas.
 *
 * Cada pieza vive en un marco vertical `aspect-[3/4]` con `object-contain`,
 * de modo que ningún cartel se recorta jamás y conserva íntegros su color y su
 * tipografía original.
 */
export function GraphicGallery({ onInspect }: GraphicGalleryProps) {
  const discipline = getDisciplineById('graphic')
  const posters = getProjectsByDiscipline('graphic')

  return (
    <section
      aria-labelledby={`${discipline.anchorId}-title`}
      data-theme="light"
      className="bg-canvas"
    >
      <ChapterDivider
        id={discipline.anchorId}
        number={discipline.number}
        title={discipline.title}
        subtitle={discipline.subtitle}
        countLabel={formatPieceCount(posters.length)}
      />

      <div className="px-5 py-14 text-ink md:px-10 md:py-20">
        <p className="max-w-[54ch] text-base font-light leading-relaxed text-muted-light md:text-lg">
          {discipline.description}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {posters.map((project) => (
            <WorkCard
              key={project.id}
              project={project}
              frame="poster"
              onInspect={onInspect}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default GraphicGallery
