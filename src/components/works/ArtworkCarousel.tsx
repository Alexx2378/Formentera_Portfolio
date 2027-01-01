import { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Keyboard } from 'swiper/modules'
import type { Swiper as SwiperInstance } from 'swiper'
import { useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'

import 'swiper/css'

import type { ArtworkWork } from '../../types/work'

interface ArtworkCarouselProps {
  items: readonly ArtworkWork[]
  hasMainPoster: boolean
  onOpenFullscreen: (index: number) => void
}

/**
 * Seamless infinite-loop artwork carousel inside a Graphic Design collection.
 * Preserves full uncropped artwork (`object-contain`), disables carousel controls
 * for single-image collections, and opens the full-screen lightbox at the exact unique index.
 */
export default function ArtworkCarousel({
  items,
  hasMainPoster,
  onOpenFullscreen,
}: ArtworkCarouselProps) {
  const reduceMotion = useReducedMotion()
  const swiperRef = useRef<SwiperInstance | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  if (items.length === 0) return null

  const count = items.length
  const hasMultiple = count > 1
  const safeIndex = ((activeIndex % count) + count) % count
  const activeArtwork = items[safeIndex]

  const goToIndex = (index: number) => {
    const swiper = swiperRef.current
    if (!swiper) return
    if (hasMultiple) {
      swiper.slideToLoop(index)
    } else {
      swiper.slideTo(index)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Collection artworks"
      className="flex flex-col gap-5"
    >
      {/* Main uncropped artwork stage */}
      <div className="relative overflow-hidden rounded-(--radius-card) border border-border bg-surface shadow-(--shadow-card)">
        <Swiper
          modules={[Keyboard, A11y]}
          loop={hasMultiple}
          slidesPerView={1}
          spaceBetween={16}
          grabCursor={hasMultiple}
          touchAngle={35}
          speed={reduceMotion ? 0 : 320}
          keyboard={{ enabled: hasMultiple, onlyInViewport: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex)
          }}
        >
          {items.map((artwork, index) => (
            <SwiperSlide key={artwork.slug}>
              <div className="flex items-center justify-center bg-background/55 p-4 sm:p-6 md:p-8">
                <button
                  type="button"
                  onClick={() => onOpenFullscreen(index)}
                  aria-label={`View ${artwork.title} in full screen`}
                  className="group relative flex max-h-[68dvh] w-full items-center justify-center rounded-lg focus-visible:outline-offset-4"
                >
                  {artwork.image ? (
                    <img
                      src={artwork.image.src}
                      alt={artwork.image.alt}
                      width={artwork.image.width}
                      height={artwork.image.height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="max-h-[64dvh] w-auto max-w-full rounded-lg object-contain transition-transform
                                 duration-(--transition-slow) ease-out group-hover:scale-[1.01]
                                 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  ) : (
                    <span className="py-24 text-sm text-muted">Artwork pending</span>
                  )}
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Continuous Prev/Next arrows (hidden for single-image collections) */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous artwork"
              className="absolute top-1/2 left-3 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center
                         rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm
                         transition-colors duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                         focus-visible:outline-offset-2 active:scale-[0.96]"
            >
              <ChevronLeft size={19} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next artwork"
              className="absolute top-1/2 right-3 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center
                         rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm
                         transition-colors duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                         focus-visible:outline-offset-2 active:scale-[0.96]"
            >
              <ChevronRight size={19} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Interactive pagination indicators */}
      {hasMultiple && (
        <div
          role="tablist"
          aria-label="Choose artwork slide"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {items.map((artwork, index) => {
            const isSelected = index === safeIndex
            return (
              <button
                key={artwork.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show ${artwork.title} (${index + 1} of ${count})`}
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

      {/* Caption bar: title, Main Poster indicator, unique count, and Full-screen trigger */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {activeArtwork.title}
          </h2>
          {safeIndex === 0 && hasMainPoster && (
            <span className="rounded-full border border-primary/40 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-primary">
              Main Poster
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {hasMultiple && (
            <span className="text-xs font-medium tabular-nums text-muted" aria-live="polite">
              {safeIndex + 1} / {count}
            </span>
          )}

          <button
            type="button"
            onClick={() => onOpenFullscreen(safeIndex)}
            className="inline-flex min-h-9 items-center gap-2 rounded-(--radius-button) border border-border
                       bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors
                       duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                       focus-visible:outline-offset-2 active:scale-[0.98]"
          >
            <Maximize2 size={14} strokeWidth={1.75} aria-hidden="true" />
            Full screen
          </button>
        </div>
      </div>

      {/* Compact thumbnail strip for direct navigation */}
      {hasMultiple && (
        <div
          aria-label="Artwork thumbnails"
          className="flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:thin]"
        >
          {items.map((artwork, index) => {
            const isSelected = index === safeIndex
            return (
              <button
                key={artwork.slug}
                type="button"
                onClick={() => goToIndex(index)}
                aria-label={`Show ${artwork.title} (${index + 1} of ${count})`}
                aria-current={isSelected ? 'true' : undefined}
                className={`relative size-16 shrink-0 overflow-hidden rounded-lg border bg-surface
                            transition-[border-color,opacity,transform] duration-(--transition-fast)
                            focus-visible:outline-offset-2 sm:size-20
                            ${
                              isSelected
                                ? 'border-primary opacity-100 ring-2 ring-primary/25'
                                : 'border-border/70 opacity-60 hover:opacity-90'
                            }`}
              >
                {artwork.image && (
                  <img
                    src={artwork.image.src}
                    alt=""
                    width={artwork.image.width}
                    height={artwork.image.height}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
