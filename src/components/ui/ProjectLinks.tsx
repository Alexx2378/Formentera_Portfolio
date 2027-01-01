import { ArrowUpRight, ExternalLink, FolderGit2, MousePointerClick } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ProjectLink, ProjectLinkType } from '../../types/work'

const linkIcons: Record<ProjectLinkType, LucideIcon> = {
  repository: FolderGit2,
  live: ExternalLink,
  prototype: MousePointerClick,
  other: ArrowUpRight,
}

interface ProjectLinksProps {
  links: readonly ProjectLink[]
  /** Visually emphasize the first link (e.g. on detail pages). */
  emphasizeFirst?: boolean
  className?: string
}

/** External project links (repository, live demo, prototype) with diagonal arrow hover cue. */
export default function ProjectLinks({
  links,
  emphasizeFirst = false,
  className = '',
}: ProjectLinksProps) {
  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {links.map((link, index) => {
        const Icon = linkIcons[link.type]
        const isPrimary = emphasizeFirst && index === 0
        const showDiagonalArrow = link.type === 'repository' || link.type === 'live'

        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group/link inline-flex items-center gap-2 rounded-(--radius-button) px-4 py-2 text-sm font-medium
                          transition-[background-color,border-color,color,transform] duration-(--transition-fast)
                          hover:-translate-y-0.5 focus-visible:outline-offset-2 active:scale-[0.98]
                          motion-reduce:transition-none motion-reduce:hover:translate-y-0
                          ${
                            isPrimary
                              ? 'bg-primary text-on-primary hover:bg-primary-hover'
                              : 'border border-border bg-surface text-foreground hover:border-primary/50 hover:bg-surface-hover'
                          }`}
            >
              <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{link.label}</span>
              {showDiagonalArrow && (
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-(--transition-fast) group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
                />
              )}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
