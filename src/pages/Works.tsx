import { useCallback, useId, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import {
  ALL_WORKS,
  getCategoryCount,
  getPrimaryWorks,
  getWorksInCategory,
  isWorkFilter,
  workCategories,
  type WorkFilter,
} from '../data/works'
import { getFilterTabId } from '../utils/works'
import CategoryFilter, { type FilterOption } from '../components/works/CategoryFilter'
import WorksCategorySection from '../sections/WorksCategorySection'

export default function Works() {
  const [searchParams, setSearchParams] = useSearchParams()
  const reduceMotion = useReducedMotion()
  const idPrefix = useId()
  const panelId = `${idPrefix}-panel`

  const rawCategory = searchParams.get('category')
  const activeFilter: WorkFilter = isWorkFilter(rawCategory) ? rawCategory : ALL_WORKS

  const filterOptions: readonly FilterOption[] = useMemo(
    () => [
      { id: ALL_WORKS, label: 'All Works', count: getCategoryCount(ALL_WORKS) },
      ...workCategories.map((category) => ({
        id: category.id,
        label: category.label,
        count: getCategoryCount(category.id),
      })),
    ],
    [],
  )

  const handleFilterChange = useCallback(
    (nextFilter: WorkFilter) => {
      if (nextFilter === ALL_WORKS) {
        setSearchParams({}, { replace: true })
      } else {
        setSearchParams({ category: nextFilter }, { replace: true })
      }
    },
    [setSearchParams],
  )

  const visibleSections = useMemo(() => {
    if (activeFilter === ALL_WORKS) {
      return workCategories
        .map((category) => ({
          category,
          items: getPrimaryWorks(category.id),
        }))
        .filter((section) => section.items.length > 0)
    }

    const selected = workCategories.find((category) => category.id === activeFilter)
    if (!selected) return []

    return [{ category: selected, items: getWorksInCategory(selected.id) }]
  }, [activeFilter])

  return (
    <div className="py-16 md:py-24">
      {/* Editorial page header */}
      <header className="max-w-2xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Selected Works
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          A curated archive of frontend development projects, UI/UX case studies, and visual
          communication pieces.
        </p>
      </header>

      {/* Primary category navigation */}
      <div className="mt-10 border-b border-border pb-4">
        <CategoryFilter
          options={filterOptions}
          value={activeFilter}
          onChange={handleFilterChange}
          panelId={panelId}
          idPrefix={idPrefix}
        />
      </div>

      {/* Filtered works panel */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={getFilterTabId(idPrefix, activeFilter)}
        className="mt-12"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeFilter}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="flex flex-col gap-20"
          >
            {visibleSections.length > 0 ? (
              visibleSections.map(({ category, items }) => (
                <WorksCategorySection
                  key={category.id}
                  category={category}
                  items={items}
                  activeFilter={activeFilter}
                  showHeader={activeFilter === ALL_WORKS}
                />
              ))
            ) : (
              <p className="py-12 text-sm text-muted">No works in this category yet.</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
