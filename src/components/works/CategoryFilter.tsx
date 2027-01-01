import { useRef } from 'react'
import type { KeyboardEvent } from 'react'
import { LayoutGroup, motion, useReducedMotion } from 'motion/react'

import type { WorkFilter } from '../../data/works'
import { getFilterTabId } from '../../utils/works'

export interface FilterOption {
  id: WorkFilter
  label: string
  count: number
}

interface CategoryFilterProps {
  options: readonly FilterOption[]
  value: WorkFilter
  onChange: (value: WorkFilter) => void
  /** id of the tab panel controlled by these tabs. */
  panelId: string
  /** Prefix used to build each tab's id, so the panel can reference it. */
  idPrefix: string
}

/**
 * Accessible category tabs (WAI-ARIA tabs pattern with automatic activation):
 * Arrow keys move between tabs, Home/End jump to the first/last tab.
 */
export default function CategoryFilter({
  options,
  value,
  onChange,
  panelId,
  idPrefix,
}: CategoryFilterProps) {
  const reduceMotion = useReducedMotion()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  function focusAndSelect(index: number) {
    const option = options[index]
    if (!option) return
    onChange(option.id)
    const tab = tabRefs.current[index]
    tab?.focus()
    tab?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = options.length - 1
    const keyMap: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const target = keyMap[event.key]
    if (target === undefined) return
    event.preventDefault()
    focusAndSelect(target)
  }

  return (
    <LayoutGroup id={`${idPrefix}-filter`}>
      <div
        role="tablist"
        aria-label="Filter works by category"
        className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {options.map((option, index) => {
          const isSelected = option.id === value

          return (
            <button
              key={option.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              id={getFilterTabId(idPrefix, option.id)}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(option.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`relative min-h-10 shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap
                          transition-colors duration-(--transition-fast) focus-visible:outline-offset-2
                          ${isSelected ? 'text-on-primary' : 'text-muted hover:bg-surface hover:text-foreground'}`}
            >
              {isSelected && (
                <motion.span
                  layoutId={`${idPrefix}-filter-indicator`}
                  transition={
                    reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }
                  }
                  className="absolute inset-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
              )}
              <span className="relative flex items-center gap-2">
                {option.label}
                <span
                  className={`text-xs tabular-nums ${isSelected ? 'text-on-primary/70' : 'text-muted/70'}`}
                  aria-label={`${option.count} ${option.count === 1 ? 'work' : 'works'}`}
                >
                  {option.count}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </LayoutGroup>
  )
}
