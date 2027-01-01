import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { GalleryHorizontal, LayoutGrid } from 'lucide-react'

import { graphicCollections, isCaseStudy, type WorkFilter } from '../data/works'
import type { Work, WorkCategory } from '../types/work'
import Reveal from '../components/animations/Reveal'
import FrontendProjectCard from '../components/works/FrontendProjectCard'
import GraphicCollectionCard from '../components/works/GraphicCollectionCard'
import GraphicCollectionCoverflow from '../components/works/GraphicCollectionCoverflow'
import UiUxCaseStudyCard from '../components/works/UiUxCaseStudyCard'

type GalleryViewMode = 'carousel' | 'grid'

interface WorksCategorySectionProps {
  category: WorkCategory
  items: readonly Work[]
  activeFilter: WorkFilter
  /** Show the category heading (used when browsing All Works). */
  showHeader: boolean
  /** Previously selected collection slug when returning from a collection detail page. */
  initialCollectionSlug?: string
}

/**
 * Renders one Works category using the presentation style configured in
 * `src/data/works/categories.ts` (`showcase`, `case-study`, or `gallery`).
 */
export default function WorksCategorySection({
  category,
  items,
  activeFilter,
  showHeader,
  initialCollectionSlug,
}: WorksCategorySectionProps) {
  const reduceMotion = useReducedMotion()
  const [galleryView, setGalleryView] = useState<GalleryViewMode>('carousel')
  const caseStudies = useMemo(() => items.filter(isCaseStudy), [items])

  if (items.length === 0) return null

  const headerCount =
    category.presentation === 'gallery'
      ? `${graphicCollections.length} ${graphicCollections.length === 1 ? 'collection' : 'collections'} · ${items.length} ${items.length === 1 ? 'artwork' : 'artworks'}`
      : `${items.length} ${items.length === 1 ? 'work' : 'works'}`

  const viewToggle =
    category.presentation === 'gallery' ? (
      <div
        role="group"
        aria-label="Gallery view mode"
        className="inline-flex items-center rounded-(--radius-button) border border-border bg-surface p-1"
      >
        <button
          type="button"
          onClick={() => setGalleryView('carousel')}
          aria-pressed={galleryView === 'carousel'}
          className={`inline-flex min-h-8 items-center gap-1.5 rounded-[calc(var(--radius-button)-4px)] px-3 py-1
                      text-xs font-medium transition-colors duration-(--transition-fast) focus-visible:outline-offset-2
                      ${
                        galleryView === 'carousel'
                          ? 'bg-primary text-on-primary'
                          : 'text-muted hover:text-foreground'
                      }`}
        >
          <GalleryHorizontal size={14} strokeWidth={1.75} aria-hidden="true" />
          Carousel
        </button>
        <button
          type="button"
          onClick={() => setGalleryView('grid')}
          aria-pressed={galleryView === 'grid'}
          className={`inline-flex min-h-8 items-center gap-1.5 rounded-[calc(var(--radius-button)-4px)] px-3 py-1
                      text-xs font-medium transition-colors duration-(--transition-fast) focus-visible:outline-offset-2
                      ${
                        galleryView === 'grid'
                          ? 'bg-primary text-on-primary'
                          : 'text-muted hover:text-foreground'
                      }`}
        >
          <LayoutGrid size={14} strokeWidth={1.75} aria-hidden="true" />
          Grid
        </button>
      </div>
    ) : null

  return (
    <section aria-labelledby={`category-${category.id}`}>
      {showHeader ? (
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2
              id={`category-${category.id}`}
              className="font-heading text-[length:var(--text-section-title)] font-semibold tracking-tight text-foreground"
            >
              {category.label}
            </h2>
            <span className="text-xs font-medium tabular-nums text-muted">{headerCount}</span>
          </div>
          {viewToggle}
        </header>
      ) : (
        <div className={viewToggle ? 'mb-6 flex flex-wrap items-center justify-between gap-4' : ''}>
          <h2 id={`category-${category.id}`} className="sr-only">
            {category.label}
          </h2>
          {viewToggle && (
            <span className="text-xs font-medium tabular-nums text-muted">{headerCount}</span>
          )}
          {viewToggle}
        </div>
      )}

      {category.presentation === 'showcase' && (
        <div className="flex flex-col divide-y divide-border">
          {caseStudies.map((work, index) => (
            <Reveal
              key={work.slug}
              delay={index * 0.05}
              className={index === 0 ? 'pb-12' : 'py-12 first:pt-0 last:pb-0'}
            >
              <FrontendProjectCard work={work} activeFilter={activeFilter} />
            </Reveal>
          ))}
        </div>
      )}

      {category.presentation === 'case-study' && (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {caseStudies.map((work, index) => (
            <Reveal key={work.slug} delay={index * 0.05}>
              <UiUxCaseStudyCard work={work} activeFilter={activeFilter} />
            </Reveal>
          ))}
        </div>
      )}

      {category.presentation === 'gallery' && (
        <AnimatePresence mode="wait" initial={false}>
          {galleryView === 'carousel' ? (
            <motion.div
              key="carousel"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
            >
              <GraphicCollectionCoverflow
                collections={graphicCollections}
                activeFilter={activeFilter}
                initialSlug={initialCollectionSlug}
              />
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
            >
              {graphicCollections.map((collection, index) => (
                <Reveal key={collection.slugPath} delay={Math.min(index * 0.04, 0.24)}>
                  <GraphicCollectionCard collection={collection} activeFilter={activeFilter} />
                </Reveal>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  )
}
