import { workCategories } from './categories'
import {
  getGraphicCollectionByPath,
  getGraphicCollectionTrail,
  graphicCollections,
  graphicDesignWorks,
} from './graphics'
import { works } from './projects'
import type {
  ArtworkWork,
  CaseStudyWork,
  CategoryId,
  Work,
  WorkCategory,
} from '../../types/work'

export * from '../../types/work'
export {
  workCategories,
  graphicCollections,
  graphicDesignWorks,
  getGraphicCollectionByPath,
  getGraphicCollectionTrail,
}

/**
 * Set to false to hide placeholder entries once real content is added
 * (or simply delete the placeholder entries from projects.ts).
 */
export const SHOW_PLACEHOLDERS = true

export const ALL_WORKS = 'all'
export type WorkFilter = typeof ALL_WORKS | CategoryId

export const visibleWorks: readonly Work[] = SHOW_PLACEHOLDERS
  ? works
  : works.filter((work) => !work.isPlaceholder)

export function isWorkFilter(value: string | null): value is WorkFilter {
  return value === ALL_WORKS || workCategories.some((category) => category.id === value)
}

export function getCategory(id: CategoryId): WorkCategory | undefined {
  return workCategories.find((category) => category.id === id)
}

/** Every work tagged with the category (used when a single category is selected). */
export function getWorksInCategory(id: CategoryId): Work[] {
  return visibleWorks.filter((work) => work.categories.includes(id))
}

/** Works whose primary category matches (used in "All Works" to avoid duplicates). */
export function getPrimaryWorks(id: CategoryId): Work[] {
  return visibleWorks.filter((work) => work.categories[0] === id)
}

export function getCategoryCount(filter: WorkFilter): number {
  return filter === ALL_WORKS ? visibleWorks.length : getWorksInCategory(filter).length
}

export function isCaseStudy(work: Work): work is CaseStudyWork {
  return work.kind === 'case-study'
}

export function isArtwork(work: Work): work is ArtworkWork {
  return work.kind === 'artwork'
}

/** Case studies that have a real (non-placeholder) detail page. */
export const detailWorks: readonly CaseStudyWork[] = visibleWorks.filter(
  (work): work is CaseStudyWork => isCaseStudy(work) && !work.isPlaceholder,
)

export function getCaseStudyBySlug(slug: string | undefined): CaseStudyWork | undefined {
  return detailWorks.find((work) => work.slug === slug)
}

export function getNextCaseStudy(slug: string): CaseStudyWork | undefined {
  if (detailWorks.length < 2) return undefined
  const index = detailWorks.findIndex((work) => work.slug === slug)
  return detailWorks[(index + 1) % detailWorks.length]
}

export function getWorkPath(work: CaseStudyWork): string {
  return `/works/${work.slug}`
}

export function getGraphicCollectionPath(slugPath: string): string {
  return `/works/collections/${slugPath}`
}
