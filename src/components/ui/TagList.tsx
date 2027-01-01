interface TagListProps {
  tags: readonly string[]
  label?: string
  className?: string
}

/** Compact list of technologies or design tools. */
export default function TagList({ tags, label = 'Technologies', className = '' }: TagListProps) {
  if (tags.length === 0) return null

  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
