import { useState } from 'react'
import { ImagePlus } from 'lucide-react'
import type { WorkImage } from '../../types/work'

interface WorkImageFrameProps {
  image?: WorkImage
  /** CSS aspect ratio, e.g. '16 / 10'. Applied to both images and placeholders. */
  aspectRatio: string
  /** Text shown inside the placeholder when no image is available or if loading fails. */
  placeholderLabel?: string
  /** Enables a subtle zoom when an ancestor with the `group` class is hovered. */
  zoomOnHover?: boolean
  className?: string
  /** Loading priority: use 'eager' for above-the-fold images. */
  loading?: 'lazy' | 'eager'
}

/**
 * Displays a project image, or a clearly labelled placeholder when the actual
 * asset has not been provided yet or fails to load.
 */
export default function WorkImageFrame({
  image,
  aspectRatio,
  placeholderLabel = 'Image pending',
  zoomOnHover = false,
  className = '',
  loading = 'lazy',
}: WorkImageFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showImage = Boolean(image && failedSrc !== image.src)

  const zoomClass = zoomOnHover
    ? 'transition-transform duration-(--transition-slow) ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
    : ''

  return (
    <div
      className={`relative overflow-hidden rounded-(--radius-card) border border-border bg-surface ${className}`}
      style={{ aspectRatio }}
    >
      {showImage && image ? (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={loading}
          decoding="async"
          onError={() => setFailedSrc(image.src)}
          className={`size-full object-cover ${zoomClass}`}
        />
      ) : (
        <div
          role="img"
          aria-label={`Placeholder: ${placeholderLabel}`}
          className={`work-placeholder flex size-full flex-col items-center justify-center gap-3 p-6 text-center ${zoomClass}`}
        >
          <span className="flex size-11 items-center justify-center rounded-full border border-border bg-background/80 text-muted">
            <ImagePlus size={18} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  )
}
