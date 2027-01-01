import { Maximize2 } from 'lucide-react'

import type { ArtworkWork } from '../../types/work'
import PlaceholderBadge from '../ui/PlaceholderBadge'
import WorkImageFrame from '../ui/WorkImageFrame'

interface GraphicDesignCardProps {
  work: ArtworkWork
  onOpen: () => void
  /** Shows a subtle "Main Poster" pill when displaying items inside a collection. */
  showMainPosterBadge?: boolean
}

/**
 * Editorial masonry tile for Graphic Design works.
 * Preserves each artwork's native aspect ratio without cropping and opens
 * the lightbox on click.
 */
export default function GraphicDesignCard({
  work,
  onOpen,
  showMainPosterBadge = false,
}: GraphicDesignCardProps) {
  return (
    <figure className="mb-7 break-inside-avoid">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Enlarge ${work.title} (${work.medium})`}
        className="group relative block w-full text-left focus-visible:outline-offset-4"
      >
        <div className="relative overflow-hidden rounded-(--radius-card) bg-surface">
          <WorkImageFrame
            image={work.image}
            aspectRatio={work.aspectRatio}
            placeholderLabel={`${work.medium} placeholder`}
            zoomOnHover
            className="border-border/70 transition-colors duration-(--transition-normal) group-hover:border-primary/45"
          />

          {showMainPosterBadge && work.isMainPoster && (
            <span
              className="pointer-events-none absolute top-3 left-3 inline-flex items-center
                         rounded-full border border-primary/40 bg-background/85 px-2.5 py-1
                         text-[11px] font-medium tracking-wide text-primary backdrop-blur-sm"
            >
              Main Poster
            </span>
          )}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 inline-flex size-8 items-center justify-center
                       rounded-full border border-border/80 bg-background/85 text-foreground opacity-0 backdrop-blur-sm
                       transition-opacity duration-(--transition-fast) group-hover:opacity-100
                       group-focus-visible:opacity-100"
          >
            <Maximize2 size={14} strokeWidth={1.75} />
          </span>
        </div>

        <figcaption className="mt-2.5 flex items-start justify-between gap-3 px-0.5">
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-medium text-foreground transition-colors duration-(--transition-fast) group-hover:text-primary sm:text-base">
              {work.title}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted">{work.medium}</p>
          </div>
          {work.isPlaceholder && <PlaceholderBadge className="shrink-0" />}
        </figcaption>
      </button>
    </figure>
  )
}
