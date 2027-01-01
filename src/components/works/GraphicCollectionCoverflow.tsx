import { useCallback, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectCoverflow, Keyboard } from 'swiper/modules'
import type { Swiper as SwiperInstance } from 'swiper'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/effect-coverflow'

import { getGraphicCollectionPath, type WorkFilter } from '../../data/works'
import type { GraphicCollection } from '../../types/work'
import type { WorksLocationState } from '../../utils/works'
import WorkImageFrame from '../ui/WorkImageFrame'

interface GraphicCollectionCoverflowProps {
  collections: readonly GraphicCollection[]
  activeFilter: WorkFilter
  /** Restores the previously focused collection when returning from a collection detail page. */
  initialSlug?: string
}

function formatMeta(collection: GraphicCollection): string {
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
 * Seamless Infinite Loop Coverflow Carousel for folder-based Graphic Design collections.
 * Active collection sits centered at full scale; neighboring covers flank both sides continuously.
 */
export default function GraphicCollectionCoverflow({
  collections,
  activeFilter,
  initialSlug,
}: GraphicCollectionCoverflowProps) {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const swiperRef = useRef<SwiperInstance | null>(null)

  const initialIndex = useMemo(() => {
    if (collections.length === 0) return 0
    if (initialSlug) {
      const found = collections.findIndex(
        (col) => col.slugPath === initialSlug || col.slug === initialSlug,
      )
      if (found >= 0) return found
    }
    const eventsIndex = collections.findIndex((col) => col.slug === 'events')
    if (eventsIndex >= 0) return eventsIndex
    return Math.floor(collections.length / 2)
  }, [collections, initialSlug])

  const [activeIndex, setActiveIndex] = useState(initialIndex)

  const openCollection = useCallback(
    (collection: GraphicCollection) => {
      const state: WorksLocationState = {
        fromFilter: activeFilter,
        restoreScrollY: window.scrollY,
        activeCollectionSlug: collection.slugPath,
      }
      navigate(getGraphicCollectionPath(collection.slugPath), { state })
    },
    [activeFilter, navigate],
  )

  if (collections.length === 0) {
    return <p className="py-8 text-sm text-muted">No graphic design collections available yet.</p>
  }

  const count = collections.length
  const canLoop = count >= 3
  const hasMultiple = count > 1
  const safeIndex = ((activeIndex % count) + count) % count
  const activeCollection = collections[safeIndex]

  const goToIndex = (index: number) => {
    const swiper = swiperRef.current
    if (!swiper) return
    if (canLoop) {
      swiper.slideToLoop(index)
    } else {
      swiper.slideTo(index)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Graphic Design collections"
      className="relative"
    >
      {/* Infinite Coverflow stage */}
      <div className="overflow-hidden py-4 sm:py-6">
        <Swiper
          modules={[EffectCoverflow, Keyboard, A11y]}
          effect="coverflow"
          loop={canLoop}
          loopAdditionalSlides={2}
          centeredSlides
          grabCursor={hasMultiple}
          initialSlide={initialIndex}
          speed={reduceMotion ? 0 : 380}
          touchAngle={35}
          watchSlidesProgress
          keyboard={{ enabled: hasMultiple, onlyInViewport: true }}
          coverflowEffect={{
            rotate: reduceMotion ? 0 : 8,
            stretch: 0,
            depth: reduceMotion ? 0 : 100,
            modifier: 1,
            scale: 0.86,
            slideShadows: false,
          }}
          slidesPerView={count === 1 ? 1 : 1.45}
          spaceBetween={16}
          breakpoints={{
            480: { slidesPerView: Math.min(1.85, count), spaceBetween: 18 },
            640: { slidesPerView: Math.min(2.6, count), spaceBetween: 20 },
            768: { slidesPerView: Math.min(3, count), spaceBetween: 22 },
            1024: { slidesPerView: Math.min(4.2, count), spaceBetween: 24 },
            1280: { slidesPerView: Math.min(5, count), spaceBetween: 26 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex)
          }}
          className="!overflow-visible"
        >
          {collections.map((collection, index) => {
            const isActive = index === safeIndex
            return (
              <SwiperSlide key={collection.slugPath} className="select-none">
                <button
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      openCollection(collection)
                    } else {
                      goToIndex(index)
                    }
                  }}
                  aria-label={
                    isActive
                      ? `Open ${collection.title} collection (${formatMeta(collection)})`
                      : `Focus ${collection.title} collection`
                  }
                  aria-current={isActive ? 'true' : undefined}
                  className={`group block w-full rounded-(--radius-card) text-left
                              transition-[opacity,transform] duration-(--transition-normal)
                              focus-visible:outline-offset-4
                              ${isActive ? 'opacity-100' : 'opacity-55 hover:opacity-80'}`}
                >
                  <WorkImageFrame
                    image={collection.cover.image}
                    aspectRatio={collection.cover.aspectRatio}
                    placeholderLabel={`${collection.title} cover`}
                    zoomOnHover={isActive}
                    loading={isActive ? 'eager' : 'lazy'}
                    className={`transition-[border-color,box-shadow] duration-(--transition-normal) ${
                      isActive
                        ? 'border-primary/55 shadow-(--shadow-card)'
                        : 'border-border/70'
                    }`}
                  />
                </button>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

      {/* Interactive pagination indicators */}
      {hasMultiple && (
        <div
          role="tablist"
          aria-label="Choose collection slide"
          className="mt-2 flex flex-wrap items-center justify-center gap-2"
        >
          {collections.map((collection, index) => {
            const isSelected = index === safeIndex
            return (
              <button
                key={collection.slugPath}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show ${collection.title} (${index + 1} of ${count})`}
                onClick={() => goToIndex(index)}
                className={`h-2 rounded-full transition-[width,background-color] duration-(--transition-fast)
                            focus-visible:outline-offset-2
                            ${
                              isSelected
                                ? 'w-6 bg-primary'
                                : 'w-2 bg-border hover:bg-muted/70'
                            }`}
              />
            )
          })}
        </div>
      )}

      {/* Active collection info & controls below the carousel */}
      <div className="mt-6 flex flex-col items-center gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Continuous Prev / Next arrows + unique slide counter */}
        <div className="flex items-center gap-2.5">
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous collection"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border
                           bg-surface text-foreground transition-colors duration-(--transition-fast)
                           hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-offset-2
                           active:scale-[0.96]"
              >
                <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next collection"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border
                           bg-surface text-foreground transition-colors duration-(--transition-fast)
                           hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-offset-2
                           active:scale-[0.96]"
              >
                <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </>
          )}

          <span className="ml-1 text-xs font-medium tabular-nums text-muted" aria-live="polite">
            {safeIndex + 1} / {count}
          </span>
        </div>

        {/* Active collection title & count */}
        <div className="text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCollection.slugPath}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduceMotion ? 0 : 0.18, ease: 'easeOut' }}
            >
              <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {activeCollection.title}
              </h3>
              <p className="mt-0.5 text-xs text-muted">{formatMeta(activeCollection)}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Open active collection link */}
        <Link
          to={getGraphicCollectionPath(activeCollection.slugPath)}
          state={
            {
              fromFilter: activeFilter,
              restoreScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
              activeCollectionSlug: activeCollection.slugPath,
            } satisfies WorksLocationState
          }
          className="group inline-flex min-h-10 items-center gap-2 rounded-(--radius-button) bg-primary px-4 py-2
                     text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                     hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
        >
          Open collection
          <ArrowUpRight
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </div>
  )
}
