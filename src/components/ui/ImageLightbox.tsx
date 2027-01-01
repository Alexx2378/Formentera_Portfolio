import { useEffect, useId, useRef } from 'react'
import type { TouchEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

import type { ArtworkWork } from '../../types/work'
import PlaceholderBadge from './PlaceholderBadge'
import TagList from './TagList'
import WorkImageFrame from './WorkImageFrame'

interface ImageLightboxProps {
  items: readonly ArtworkWork[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

/**
 * Accessible modal lightbox for viewing graphic design works at full scale
 * without leaving the Works page. Supports Escape and Left/Right arrow keys.
 */
export default function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const reduceMotion = useReducedMotion()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const touchStartXRef = useRef<number | null>(null)
  const titleId = useId()
  const descriptionId = useId()

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const activeItem = isOpen ? items[activeIndex] : null
  const hasMultiple = items.length > 1

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (!hasMultiple || event.touches.length !== 1) return
    touchStartXRef.current = event.touches[0].clientX
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (!hasMultiple || activeIndex === null || touchStartXRef.current === null) return
    const deltaX = event.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 48) return
    if (deltaX < 0) {
      onNavigate((activeIndex + 1) % items.length)
    } else {
      onNavigate((activeIndex - 1 + items.length) % items.length)
    }
  }

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (hasMultiple && event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate((activeIndex! + 1) % items.length)
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate((activeIndex! - 1 + items.length) % items.length)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={activeItem.summary ? descriptionId : undefined}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-60 flex items-center justify-center bg-background/90 p-4 backdrop-blur-md sm:p-6 md:p-10"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden
                       rounded-(--radius-card) border border-border bg-surface shadow-(--shadow-card)
                       lg:flex-row"
          >
            {/* Close button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close artwork preview"
              className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center
                         rounded-(--radius-button) border border-border bg-background/85 text-foreground
                         backdrop-blur-sm transition-colors duration-(--transition-fast)
                         hover:border-primary/50 hover:bg-surface-hover focus-visible:outline-offset-2"
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>

            {/* Artwork stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative flex min-h-64 flex-1 items-center justify-center bg-background/75 p-4 sm:p-6 lg:min-h-[520px] lg:p-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeItem.slug}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}
                  className="flex max-h-full max-w-full items-center justify-center"
                >
                  {activeItem.image ? (
                    <img
                      src={activeItem.image.src}
                      alt={activeItem.image.alt}
                      width={activeItem.image.width}
                      height={activeItem.image.height}
                      decoding="async"
                      className="max-h-[62dvh] w-auto max-w-full rounded-lg object-contain lg:max-h-[78dvh]"
                    />
                  ) : (
                    <div className="w-full max-w-md">
                      <WorkImageFrame
                        aspectRatio={activeItem.aspectRatio}
                        placeholderLabel={`${activeItem.medium} artwork pending`}
                        className="max-h-[58dvh]"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous artwork"
                    className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center
                               rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm
                               transition-colors duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                               focus-visible:outline-offset-2"
                  >
                    <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next artwork"
                    className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center
                               rounded-full border border-border bg-background/85 text-foreground backdrop-blur-sm
                               transition-colors duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                               focus-visible:outline-offset-2"
                  >
                    <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Artwork context panel */}
            <aside className="flex w-full shrink-0 flex-col justify-between gap-6 border-t border-border p-6 lg:w-76 lg:border-t-0 lg:border-l lg:pt-14">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                    {activeItem.medium}
                  </span>
                  {activeItem.year && (
                    <span className="text-xs tabular-nums text-muted">· {activeItem.year}</span>
                  )}
                  {activeItem.isPlaceholder && <PlaceholderBadge />}
                </div>

                <h2
                  id={titleId}
                  className="mt-3 font-heading text-2xl font-semibold tracking-tight text-foreground"
                >
                  {activeItem.title}
                </h2>

                {activeItem.collection && (
                  <p className="mt-2 text-xs text-muted">
                    Series: <span className="font-medium text-foreground">{activeItem.collection}</span>
                  </p>
                )}

                {activeItem.summary && (
                  <p id={descriptionId} className="mt-3 text-sm leading-relaxed text-muted">
                    {activeItem.summary}
                  </p>
                )}

                {activeItem.context && (
                  <p className="mt-3 text-xs text-muted/85">{activeItem.context}</p>
                )}

                {activeItem.tools && activeItem.tools.length > 0 && (
                  <TagList tags={activeItem.tools} label="Design tools" className="mt-5" />
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
                <span className="tabular-nums">
                  {activeIndex + 1} / {items.length}
                </span>
                <span>{hasMultiple ? 'Arrow keys or Esc' : 'Press Esc to close'}</span>
              </div>
            </aside>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
