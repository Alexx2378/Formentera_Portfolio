import type { MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowUpRight, Images, Layers } from 'lucide-react'

import { getGraphicCollectionPath, type WorkFilter } from '../../data/works'
import type { GraphicCollection } from '../../types/work'
import type { WorksLocationState } from '../../utils/works'
import WorkImageFrame from '../ui/WorkImageFrame'

interface GraphicCollectionCardProps {
  collection: GraphicCollection
  activeFilter: WorkFilter
}

function formatCollectionMeta(collection: GraphicCollection): string {
  const subCount = collection.subcollections.length
  const artCount = collection.totalArtworks
  const artLabel = `${artCount} ${artCount === 1 ? 'artwork' : 'artworks'}`

  if (subCount > 0) {
    const subLabel = `${subCount} ${subCount === 1 ? 'collection' : 'collections'}`
    return `${subLabel} · ${artLabel}`
  }

  return artLabel
}

/**
 * Editorial album card for a folder-based Graphic Design collection.
 * Displays the deterministically selected cover image as the primary visual,
 * with subtle layered-sheet depth and full-card click navigation.
 */
export default function GraphicCollectionCard({
  collection,
  activeFilter,
}: GraphicCollectionCardProps) {
  const navigate = useNavigate()
  const path = getGraphicCollectionPath(collection.slugPath)
  const metaLabel = formatCollectionMeta(collection)
  const hasSubcollections = collection.subcollections.length > 0

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    event.preventDefault()
    const state: WorksLocationState = {
      fromFilter: activeFilter,
      restoreScrollY: window.scrollY,
    }
    navigate(path, { state })
  }

  return (
    <article className="flex flex-col">
      <Link
        to={path}
        onClick={handleClick}
        aria-label={`Open ${collection.title} (${metaLabel})`}
        className="group block rounded-(--radius-card) focus-visible:outline-offset-4"
      >
        {/* Subtle layered-album depth behind the cover image */}
        <div className="relative pt-2.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-4 rounded-t-(--radius-card)
                       border border-b-0 border-border/60 bg-surface/60
                       transition-transform duration-(--transition-normal) ease-out
                       group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-1 h-4 rounded-t-(--radius-card)
                       border border-b-0 border-border/80 bg-surface/90
                       transition-transform duration-(--transition-normal) ease-out
                       group-hover:-translate-y-0.5 motion-reduce:transition-none"
          />

          <div className="relative overflow-hidden rounded-(--radius-card) bg-surface">
            <WorkImageFrame
              image={collection.cover.image}
              aspectRatio={collection.cover.aspectRatio}
              placeholderLabel={`${collection.title} cover`}
              zoomOnHover
              className="border-border/80 transition-colors duration-(--transition-normal) group-hover:border-primary/50"
            />

            {/* Subtle gallery indicator badge */}
            <span
              className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5
                         rounded-full border border-border/80 bg-background/85 px-2.5 py-1 text-xs
                         font-medium tabular-nums text-foreground backdrop-blur-sm"
            >
              {hasSubcollections ? (
                <Layers size={13} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Images size={13} strokeWidth={1.75} aria-hidden="true" />
              )}
              {collection.totalArtworks}
            </span>
          </div>
        </div>

        {/* Collection caption */}
        <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
          <div className="min-w-0">
            <h3 className="truncate font-heading text-base font-semibold tracking-tight text-foreground transition-colors duration-(--transition-fast) group-hover:text-primary">
              {collection.title}
            </h3>
            <p className="mt-0.5 truncate text-xs text-muted">{metaLabel}</p>
          </div>

          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full
                       border border-border/80 text-muted transition-all duration-(--transition-fast)
                       group-hover:border-primary/50 group-hover:text-primary"
          >
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </Link>
    </article>
  )
}
