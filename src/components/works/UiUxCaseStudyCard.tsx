import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

import type { CaseStudyWork } from '../../types/work'
import { getWorkPath, type WorkFilter } from '../../data/works'
import type { WorksLocationState } from '../../utils/works'
import PlaceholderBadge from '../ui/PlaceholderBadge'
import ProjectLinks from '../ui/ProjectLinks'
import TagList from '../ui/TagList'
import WorkImageFrame from '../ui/WorkImageFrame'

interface UiUxCaseStudyCardProps {
  work: CaseStudyWork
  activeFilter: WorkFilter
}

/**
 * Case study card for UI/UX Design projects:
 * communicates interface mockup, design process stages, and tools.
 */
export default function UiUxCaseStudyCard({ work, activeFilter }: UiUxCaseStudyCardProps) {
  const detailPath = getWorkPath(work)
  const navState: WorksLocationState = { fromFilter: activeFilter }
  const coverAspectRatio = work.cover ? `${work.cover.width} / ${work.cover.height}` : '4 / 3'

  const imageFrame = (
    <WorkImageFrame
      image={work.cover}
      aspectRatio={coverAspectRatio}
      placeholderLabel={work.isPlaceholder ? 'UI/UX mockup placeholder' : 'Interface mockup pending'}
      zoomOnHover={!work.isPlaceholder}
      className="rounded-b-none border-0 border-b border-border"
    />
  )

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-(--radius-card) border border-border bg-surface
                 transition-[border-color,transform,box-shadow] duration-(--transition-normal)
                 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-(--shadow-card)
                 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {work.isPlaceholder ? (
        imageFrame
      ) : (
        <Link
          to={detailPath}
          state={navState}
          aria-label={`Read case study for ${work.title}`}
          className="block focus-visible:outline-offset-[-2px]"
        >
          {imageFrame}
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            {work.year && <span className="tabular-nums font-medium text-primary">{work.year}</span>}
            {work.context && <span>{work.context}</span>}
          </div>
          {work.isPlaceholder && <PlaceholderBadge />}
        </div>

        <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {work.isPlaceholder ? (
            work.title
          ) : (
            <Link
              to={detailPath}
              state={navState}
              className="rounded-sm transition-colors duration-(--transition-fast)
                         hover:text-primary focus-visible:outline-offset-2"
            >
              {work.title}
            </Link>
          )}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">{work.summary}</p>

        {work.stages && work.stages.length > 0 && (
          <ol
            aria-label="Design process stages"
            className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted"
          >
            {work.stages.map((stage, index) => (
              <li key={stage} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span className="text-border" aria-hidden="true">
                    /
                  </span>
                )}
                <span>{stage}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-auto pt-6">
          <TagList tags={work.tools} label={`${work.title} design tools`} />

          {(!work.isPlaceholder || work.links.length > 0) && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              {!work.isPlaceholder && (
                <Link
                  to={detailPath}
                  state={navState}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary
                             transition-colors duration-(--transition-fast) hover:text-primary-hover
                             focus-visible:outline-offset-2"
                >
                  Read case study
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              )}
              <ProjectLinks links={work.links} />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
