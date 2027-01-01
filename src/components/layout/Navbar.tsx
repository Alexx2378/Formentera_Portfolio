import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react'
import { Download, Menu, X } from 'lucide-react'

import ThemeToggle from './ThemeToggle'
import { navigationItems, siteConfig } from '../../config/site'
import type { Theme } from '../../hooks/useTheme'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

/** Matches Tailwind's `md` breakpoint, where the desktop navigation appears. */
const DESKTOP_QUERY = '(min-width: 48rem)'

const indicatorSpring = { type: 'spring', stiffness: 380, damping: 32 } as const

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileMenuId = useId()
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 8)
  })

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  // Mobile menu side effects: Escape to close, auto-close on desktop
  // breakpoint, and prevent the page behind from scrolling.
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const desktopMedia = window.matchMedia(DESKTOP_QUERY)
    function handleBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    desktopMedia.addEventListener('change', handleBreakpoint)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      desktopMedia.removeEventListener('change', handleBreakpoint)
    }
  }, [isMenuOpen])

  const isElevated = isScrolled || isMenuOpen

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md
                    transition-[background-color,border-color] duration-(--transition-normal)
                    ${
                      isElevated
                        ? 'border-border bg-background/80'
                        : 'border-transparent bg-background/50'
                    }`}
      >
        <div className="mx-auto flex h-16 max-w-(--container-width) items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label={`${siteConfig.name}, home`}
            className="group -mx-1 rounded-md px-1 font-heading text-2xl font-bold tracking-tight
                       text-foreground focus-visible:outline-offset-2"
          >
            {siteConfig.brandMark.replace(/\.$/, '')}
            <span className="text-primary transition-colors duration-(--transition-normal) group-hover:text-primary-hover">
              .
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden md:block">
            <LayoutGroup id="desktop-nav">
              <ul className="flex items-center gap-1">
                {navigationItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `relative block rounded-(--radius-button) px-3.5 py-2 text-sm font-medium
                         transition-colors duration-(--transition-fast)
                         focus-visible:outline-offset-2
                         ${
                           isActive
                             ? 'text-foreground'
                             : 'text-muted hover:bg-surface/60 hover:text-foreground'
                         }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.span
                              layoutId="desktop-nav-indicator"
                              transition={reduceMotion ? { duration: 0 } : indicatorSpring}
                              className="absolute inset-0 rounded-(--radius-button) border border-border bg-surface"
                              aria-hidden="true"
                            >
                              <span className="absolute inset-x-3 -bottom-px h-px bg-primary" />
                            </motion.span>
                          )}
                          <span className="relative">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </LayoutGroup>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                download
                className="hidden items-center gap-2 rounded-(--radius-button) border border-border
                           px-3.5 py-2 text-sm font-medium text-foreground
                           transition-colors duration-(--transition-fast)
                           hover:border-primary/50 hover:bg-surface md:inline-flex"
              >
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                Résumé
              </a>
            )}

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls={mobileMenuId}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex size-10 items-center justify-center rounded-(--radius-button)
                         border border-border bg-surface text-foreground
                         transition-colors duration-(--transition-normal)
                         hover:bg-surface-hover focus-visible:outline-offset-2
                         active:scale-[0.97] md:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMenuOpen ? 'close' : 'open'}
                  initial={reduceMotion ? false : { opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, rotate: 90 }}
                  transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  className="flex"
                  aria-hidden="true"
                >
                  {isMenuOpen ? (
                    <X size={20} strokeWidth={1.75} />
                  ) : (
                    <Menu size={20} strokeWidth={1.75} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id={mobileMenuId}
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="absolute inset-x-0 top-full border-b border-border bg-background md:hidden"
            >
              <LayoutGroup id="mobile-nav">
                <ul className="mx-auto flex max-w-(--container-width) flex-col gap-1 px-4 py-4 sm:px-6">
                  {navigationItems.map((item, index) => (
                    <motion.li
                      key={item.path}
                      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.2,
                        delay: reduceMotion ? 0 : 0.03 * index,
                      }}
                    >
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `relative flex items-center rounded-(--radius-button) px-4 py-3
                           font-heading text-lg transition-colors duration-(--transition-fast)
                           focus-visible:outline-offset-0
                           ${
                             isActive
                               ? 'bg-surface text-foreground'
                               : 'text-muted hover:bg-surface/60 hover:text-foreground'
                           }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {isActive && (
                              <motion.span
                                layoutId="mobile-nav-indicator"
                                className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-primary"
                                aria-hidden="true"
                              />
                            )}
                            {item.label}
                          </>
                        )}
                      </NavLink>
                    </motion.li>
                  ))}

                  {siteConfig.resumeUrl && (
                    <li className="mt-2 border-t border-border pt-3">
                      <a
                        href={siteConfig.resumeUrl}
                        download
                        onClick={closeMenu}
                        className="flex items-center gap-2 rounded-(--radius-button) px-4 py-3
                                   text-sm font-medium text-foreground hover:bg-surface"
                      >
                        <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                        Download résumé
                      </a>
                    </li>
                  )}
                </ul>
              </LayoutGroup>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Scrim behind the mobile menu (outside the header so `backdrop-filter`
          does not become the containing block for this fixed element). */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-[2px] md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  )
}
