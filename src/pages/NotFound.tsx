import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">Error 404</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The page you are looking for does not exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-(--radius-button) bg-primary px-5 py-2.5
                   text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                   hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
      >
        <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  )
}
