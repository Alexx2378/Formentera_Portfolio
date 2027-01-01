import type { WorkFilter } from '../data/works'

/** Converts a CSS aspect ratio such as '4 / 5' into a numeric ratio (width / height). */
export function parseAspectRatio(ratio: string): number {
  const [width, height] = ratio.split('/').map((part) => Number.parseFloat(part))
  if (!width || !height) return 1
  return width / height
}

/** Router state passed between Works and detail/collection pages to restore filter & scroll. */
export interface WorksLocationState {
  fromFilter?: WorkFilter
  restoreScrollY?: number
  /** Preserves the active Graphic Design collection when returning to the carousel. */
  activeCollectionSlug?: string
}

export function getWorksPath(filter: WorkFilter | undefined): string {
  return !filter || filter === 'all' ? '/works' : `/works?category=${filter}`
}

export function getFilterTabId(idPrefix: string, id: WorkFilter): string {
  return `${idPrefix}-tab-${id}`
}

/** Shared Motion easing curve for subtle, composed transitions. */
export const revealTransition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] } as const
