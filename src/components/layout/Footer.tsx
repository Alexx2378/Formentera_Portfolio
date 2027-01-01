import { Link } from 'react-router'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

import { navigationItems, siteConfig } from '../../config/site'

const linkClass =
  'inline-flex items-center gap-1.5 rounded-sm text-sm text-muted ' +
  'transition-colors duration-(--transition-fast) hover:text-foreground ' +
  'focus-visible:outline-offset-2'

const headingClass = 'text-xs font-medium uppercase tracking-[0.14em] text-muted/80'

export default function Footer() {
  const reduceMotion = useReducedMotion()
  const currentYear = new Date().getFullYear()

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-(--container-width) px-6 pt-14 pb-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Branding */}
          <div className="md:col-span-6">
            <Link
              to="/"
              className="rounded-sm font-heading text-xl font-semibold tracking-tight text-foreground
                         focus-visible:outline-offset-2"
            >
              {siteConfig.name}
              <span className="text-primary">.</span>
            </Link>
            <p className="mt-2 text-sm font-medium text-primary">{siteConfig.role}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.summary}
            </p>
          </div>

          {/* Site links */}
          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h2 className={headingClass}>Navigate</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* External / contact links */}
          <div className="md:col-span-3">
            <h2 className={headingClass}>Connect</h2>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={siteConfig.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group ${linkClass}`}
                >
                  GitHub
                  <span className="text-muted/70">@{siteConfig.github.username}</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-(--transition-fast)
                               group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className={`break-all ${linkClass}`}
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact Me
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                       px-3 py-1.5 text-xs font-medium text-muted
                       transition-colors duration-(--transition-fast)
                       hover:border-primary/50 hover:text-foreground focus-visible:outline-offset-2"
          >
            Back to top
            <ArrowUp
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
