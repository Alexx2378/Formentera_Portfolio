import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

import type { CaseStudyWork } from '../../types/work'
import { getWorkPath, type WorkFilter } from '../../data/works'
import type { WorksLocationState } from '../../utils/works'
import PlaceholderBadge from '../ui/PlaceholderBadge'
import ProjectLinks from '../ui/ProjectLinks'
import TagList from '../ui/TagList'
import WorkImageFrame from '../ui/WorkImageFrame'

interface FrontendProjectCardProps {
  work: CaseStudyWork
  activeFilter: WorkFilter
}

/**
 * Editorial showcase row for Frontend Development projects:
 * large screenshot preview alongside project overview, tech stack, and links.
 */
export default function FrontendProjectCard({ work, activeFilter }: FrontendProjectCardProps) {
  const detailPath = getWorkPath(work)
  const navState: WorksLocationState = { fromFilter: activeFilter }
  const coverAspectRatio = work.cover ? `${work.cover.width} / ${work.cover.height}` : '16 / 10'

  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Large screenshot preview */}
      <div className="lg:col-span-7">
        {work.isPlaceholder ? (
          <WorkImageFrame
            image={work.cover}
            aspectRatio={coverAspectRatio}
            placeholderLabel="Project screenshot pending"
          />
        ) : (
          <Link
            to={detailPath}
            state={navState}
            aria-label={`View details for ${work.title}`}
            className="block rounded-(--radius-card) focus-visible:outline-offset-4"
          >
            <WorkImageFrame
              image={work.cover}
              aspectRatio={coverAspectRatio}
              placeholderLabel="Screenshot pending"
              zoomOnHover
              className="transition-colors duration-(--transition-normal) group-hover:border-primary/40"
            />
          </Link>
        )}
      </div>

      {/* Project details */}
      <div className="flex flex-col lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          {work.year && <span className="tabular-nums font-medium text-primary">{work.year}</span>}
          {work.context && (
            <>
              {work.year && <span aria-hidden="true">·</span>}
              <span>{work.context}</span>
            </>
          )}
          {work.institution && (
            <>
              <span aria-hidden="true">·</span>
              <span>{work.institution}</span>
            </>
          )}
          {work.isPlaceholder && <PlaceholderBadge />}
        </div>

        <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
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

        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{work.summary}</p>

        <TagList tags={work.tools} label={`${work.title} technologies`} className="mt-6" />

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {!work.isPlaceholder && (
            <Link
              to={detailPath}
              state={navState}
              className="inline-flex items-center gap-2 rounded-(--radius-button) bg-primary px-4 py-2
                         text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                         hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
            >
              View project
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}

          <ProjectLinks links={work.links} />
        </div>
      </div>
    </article>
  )
}
