import { useMemo } from 'react'

import { graphicCollections, isCaseStudy, type WorkFilter } from '../data/works'
import type { Work, WorkCategory } from '../types/work'
import Reveal from '../components/animations/Reveal'
import FrontendProjectCard from '../components/works/FrontendProjectCard'
import GraphicCollectionCard from '../components/works/GraphicCollectionCard'
import UiUxCaseStudyCard from '../components/works/UiUxCaseStudyCard'

interface WorksCategorySectionProps {
  category: WorkCategory
  items: readonly Work[]
  activeFilter: WorkFilter
  /** Show the category heading (used when browsing All Works). */
  showHeader: boolean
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
}: WorksCategorySectionProps) {
  const caseStudies = useMemo(() => items.filter(isCaseStudy), [items])

  if (items.length === 0) return null

  const headerCount =
    category.presentation === 'gallery'
      ? `${graphicCollections.length} ${graphicCollections.length === 1 ? 'collection' : 'collections'} · ${items.length} ${items.length === 1 ? 'artwork' : 'artworks'}`
      : `${items.length} ${items.length === 1 ? 'work' : 'works'}`

  return (
    <section aria-labelledby={`category-${category.id}`}>
      {showHeader ? (
        <header className="mb-10 border-b border-border pb-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id={`category-${category.id}`}
              className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {category.label}
            </h2>
            <span className="text-xs font-medium tabular-nums text-muted">{headerCount}</span>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {category.description}
          </p>
        </header>
      ) : (
        <div className="mb-8">
          <h2 id={`category-${category.id}`} className="sr-only">
            {category.label}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {category.description}
          </p>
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
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {graphicCollections.map((collection, index) => (
            <Reveal key={collection.slugPath} delay={Math.min(index * 0.04, 0.24)}>
              <GraphicCollectionCard collection={collection} activeFilter={activeFilter} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
