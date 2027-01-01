/**
 * Type definitions for portfolio works and folder-based graphic collections.
 *
 * To add a new primary category (for example, Film & Video Production):
 *   1. Add its id to `CategoryId` below (e.g. `'film-video'`).
 *   2. Add a matching entry in `src/data/works/categories.ts`.
 *   3. Tag projects in `src/data/works/projects.ts` with the new category id.
 */

export type CategoryId = 'frontend' | 'ui-ux' | 'graphic-design'

/** How a category's works are laid out on the Works page. */
export type PresentationStyle = 'showcase' | 'case-study' | 'gallery'

export interface WorkCategory {
  id: CategoryId
  label: string
  description: string
  presentation: PresentationStyle
}

export interface WorkImage {
  /** Path relative to /public, e.g. '/images/frontend/project-cover.webp'. */
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

export type ProjectLinkType = 'repository' | 'live' | 'prototype' | 'other'

export interface ProjectLink {
  label: string
  href: string
  type: ProjectLinkType
}

export interface ProcessStep {
  title: string
  description: string
}

export interface TeamRoleItem {
  area: string
  summary: string
  /** Highlights Alexandra's specific role within a collaborative project. */
  isMyRole?: boolean
}

interface BaseWork {
  /** Unique, URL-safe identifier. Also used for detail page routes. */
  slug: string
  title: string
  /**
   * One or more categories. The first entry is the primary category: in the
   * "All Works" view the project appears only in that section so it is never
   * duplicated across sections.
   */
  categories: readonly [CategoryId, ...CategoryId[]]
  year?: number
  summary?: string
  /** Marks clearly identified placeholder entries awaiting real content. */
  isPlaceholder?: boolean
}

/** Development and UI/UX projects with dedicated detail pages. */
export interface CaseStudyWork extends BaseWork {
  kind: 'case-study'
  /** Optional full formal title (e.g. capstone thesis title) shown on the detail page. */
  fullTitle?: string
  summary: string
  cover?: WorkImage
  /** Short context line, e.g. 'Collaborative Capstone Project'. */
  context?: string
  /** Institution or organization associated with the project. */
  institution?: string
  /** Optional additional domain labels shown alongside primary categories (e.g. 'IoT'). */
  domainLabels?: readonly string[]
  /** Primary (frontend/design) technologies used by Alexandra. */
  tools: readonly string[]
  /** Overall system technologies when distinct from frontend responsibilities. */
  systemTools?: readonly string[]
  links: readonly ProjectLink[]
  /** Optional note clarifying collaborative repository ownership. */
  repositoryNote?: string
  /** Short stage labels shown on UI/UX cards, e.g. ['Research', 'Wireframes']. */
  stages?: readonly string[]
  overview?: string
  /** Multi-paragraph overview shown on the detail page. */
  overviewParagraphs?: readonly string[]
  problem?: string
  role?: string
  contributions?: readonly string[]
  teamRoles?: readonly TeamRoleItem[]
  highlights?: readonly string[]
  process?: readonly ProcessStep[]
  gallery?: readonly WorkImage[]
}

/** Individual graphic design artwork located inside a physical folder collection. */
export interface ArtworkWork extends BaseWork {
  kind: 'artwork'
  /** Original filename on disk. */
  filename?: string
  image?: WorkImage
  /** CSS aspect ratio used for layout stability, e.g. '1 / 1' or '4 / 5'. */
  aspectRatio: string
  /** Display title of the containing folder collection. */
  medium: string
  /** Containing folder collection title. */
  collection?: string
  /** True when selected via distinct MP or Main Poster filename label. */
  isMainPoster?: boolean
  tools?: readonly string[]
  context?: string
}

export type CoverSelectionRule =
  | 'custom-override'
  | 'mp'
  | 'main-poster'
  | 'first-alphabetical'
  | 'child-collection'

/** Recursive folder-based graphic design collection mirroring `public/images/graphic-design/`. */
export interface GraphicCollection {
  kind: 'graphic-collection'
  /** Single URL segment for this folder (e.g. 'nexcipher'). */
  slug: string
  /** Full nested URL path relative to `/works/collections/` (e.g. 'events/nexcipher'). */
  slugPath: string
  /** Ordered URL segments from top-level folder down to this folder. */
  pathSegments: readonly string[]
  /** Original physical folder name on disk. */
  folderName: string
  /** Cleaned display title preserving the folder's original meaning. */
  title: string
  /** How the cover photo was deterministically selected. */
  coverRule: CoverSelectionRule
  /** True if the cover was selected via MP or Main Poster label. */
  hasMainPoster: boolean
  /** Selected cover artwork. */
  cover: ArtworkWork
  /** Direct artworks inside this folder (cover placed first when present). */
  items: readonly ArtworkWork[]
  /** Non-empty direct child folders inside this folder. */
  subcollections: readonly GraphicCollection[]
  /** Total number of artworks in this folder and all nested subcollections. */
  totalArtworks: number
}

export type Work = CaseStudyWork | ArtworkWork
