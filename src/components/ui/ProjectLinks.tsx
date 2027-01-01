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

/** External project links (repository, live demo, prototype). */
export default function ProjectLinks({
  links,
  emphasizeFirst = false,
  className = '',
}: ProjectLinksProps) {
  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map((link, index) => {
        const Icon = linkIcons[link.type]
        const isPrimary = emphasizeFirst && index === 0

        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-(--radius-button) px-3.5 py-2 text-sm font-medium
                          transition-colors duration-(--transition-fast) focus-visible:outline-offset-2
                          active:scale-[0.98]
                          ${
                            isPrimary
                              ? 'bg-primary text-on-primary hover:bg-primary-hover'
                              : 'border border-border text-foreground hover:border-primary/50 hover:bg-surface'
                          }`}
            >
              <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
              {link.label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
