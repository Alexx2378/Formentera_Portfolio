import { useCallback, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ChevronRight, Images, Layers } from 'lucide-react'

import { getGraphicCollectionPath, getGraphicCollectionTrail } from '../data/works'
import { getWorksPath, revealTransition, type WorksLocationState } from '../utils/works'
import ImageLightbox from '../components/ui/ImageLightbox'
import GraphicCollectionCard from '../components/works/GraphicCollectionCard'
import GraphicDesignCard from '../components/works/GraphicDesignCard'

export default function GraphicCollectionDetail() {
  const { '*': collectionPath } = useParams()
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const state = location.state as WorksLocationState | null
  const fromFilter = state?.fromFilter ?? 'graphic-design'
  const worksReturnPath = getWorksPath(fromFilter)

  const trail = getGraphicCollectionTrail(collectionPath)
  const collection = trail[trail.length - 1]
  const parentCollection = trail.length > 1 ? trail[trail.length - 2] : undefined

  const backPath = parentCollection
    ? getGraphicCollectionPath(parentCollection.slugPath)
    : worksReturnPath
  const backLabel = parentCollection ? `Back to ${parentCollection.title}` : 'Back to Graphic Design'
  const backState: WorksLocationState | undefined =
    state?.restoreScrollY !== undefined
      ? { fromFilter, restoreScrollY: state.restoreScrollY }
      : { fromFilter }

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), [])
  const handleNavigateLightbox = useCallback((index: number) => setLightboxIndex(index), [])

  if (!collection) {
    return (
      <section className="py-24">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">404</p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Collection not found
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The graphic design collection you are looking for does not exist or contains no artworks.
        </p>
        <Link
          to={worksReturnPath}
          className="mt-8 inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                     px-4 py-2 text-sm font-medium text-foreground transition-colors
                     duration-(--transition-fast) hover:border-primary/50 hover:bg-surface"
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          Back to Graphic Design
        </Link>
      </section>
    )
  }

  const hasSubcollections = collection.subcollections.length > 0
  const hasDirectArtworks = collection.items.length > 0

  return (
    <motion.article
      key={collection.slugPath}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : revealTransition}
      className="py-12 md:py-20"
    >
      {/* Back navigation + Breadcrumbs */}
      <div className="flex flex-col gap-4">
        <Link
          to={backPath}
          state={backState}
          className="inline-flex w-fit items-center gap-2 rounded-sm text-sm font-medium text-muted
                     transition-colors duration-(--transition-fast) hover:text-foreground
                     focus-visible:outline-offset-2"
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          {backLabel}
        </Link>

        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            <li>
              <Link
                to="/works"
                className="rounded-sm transition-colors duration-(--transition-fast) hover:text-foreground"
              >
                Works
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} strokeWidth={1.75} />
            </li>
            <li>
              <Link
                to="/works?category=graphic-design"
                className="rounded-sm transition-colors duration-(--transition-fast) hover:text-foreground"
              >
                Graphic Design
              </Link>
            </li>
            {trail.map((node, index) => {
              const isCurrent = index === trail.length - 1
              return (
                <li key={node.slugPath} className="inline-flex items-center gap-1.5">
                  <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
                  {isCurrent ? (
                    <span aria-current="page" className="font-medium text-foreground">
                      {node.title}
                    </span>
                  ) : (
                    <Link
                      to={getGraphicCollectionPath(node.slugPath)}
                      state={{ fromFilter }}
                      className="rounded-sm transition-colors duration-(--transition-fast) hover:text-foreground"
                    >
                      {node.title}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
      </div>

      {/* Collection header */}
      <header className="mt-8 border-b border-border pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
              {parentCollection ? parentCollection.title : 'Graphic Design'}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {collection.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasSubcollections && (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium tabular-nums text-muted">
                <Layers size={14} strokeWidth={1.75} aria-hidden="true" />
                {collection.subcollections.length}{' '}
                {collection.subcollections.length === 1 ? 'collection' : 'collections'}
              </span>
            )}
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium tabular-nums text-muted">
              <Images size={14} strokeWidth={1.75} aria-hidden="true" />
              {collection.totalArtworks}{' '}
              {collection.totalArtworks === 1 ? 'artwork' : 'artworks'}
            </span>
          </div>
        </div>
      </header>

      {/* Nested subcollections */}
      {hasSubcollections && (
        <section
          aria-labelledby={hasDirectArtworks ? 'subcollections-heading' : undefined}
          aria-label={!hasDirectArtworks ? `${collection.title} subcollections` : undefined}
          className="mt-12"
        >
          {hasDirectArtworks && (
            <h2
              id="subcollections-heading"
              className="mb-6 font-heading text-xl font-semibold tracking-tight text-foreground"
            >
              Collections
            </h2>
          )}

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {collection.subcollections.map((sub) => (
              <GraphicCollectionCard
                key={sub.slugPath}
                collection={sub}
                activeFilter={fromFilter}
              />
            ))}
          </div>
        </section>
      )}

      {/* Direct artworks in this folder (Main Poster displayed first) */}
      {hasDirectArtworks && (
        <section
          aria-labelledby={hasSubcollections ? 'artworks-heading' : undefined}
          aria-label={!hasSubcollections ? `${collection.title} gallery` : undefined}
          className="mt-12"
        >
          {hasSubcollections && (
            <h2
              id="artworks-heading"
              className="mb-6 font-heading text-xl font-semibold tracking-tight text-foreground"
            >
              Artworks
            </h2>
          )}

          <div className="columns-1 gap-7 sm:columns-2 lg:columns-3">
            {collection.items.map((artwork, index) => (
              <GraphicDesignCard
                key={artwork.slug}
                work={artwork}
                showMainPosterBadge={index === 0 && collection.hasMainPoster}
                onOpen={() => setLightboxIndex(index)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Shared accessible lightbox */}
      <ImageLightbox
        items={collection.items}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </motion.article>
  )
}
