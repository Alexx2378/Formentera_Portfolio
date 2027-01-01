interface PlaceholderBadgeProps {
  label?: string
  className?: string
}

/** Marks example content that will be replaced with real work. */
export default function PlaceholderBadge({
  label = 'Placeholder',
  className = '',
}: PlaceholderBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-dashed border-muted/60 px-2.5 py-0.5
                  text-[11px] font-medium uppercase tracking-[0.12em] text-muted ${className}`}
    >
      {label}
    </span>
  )
}
