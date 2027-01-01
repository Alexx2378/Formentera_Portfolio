import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'

import Navbar from './Navbar'
import Footer from './Footer'
import { useTheme } from '../../hooks/useTheme'

export default function MainLayout() {
  // Single source of truth for the theme: the hook is called only here and
  // its state is passed down, so components never hold competing theme states.
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  // Start each route at the top, unless returning to a saved scroll position.
  useEffect(() => {
    const state = location.state as { restoreScrollY?: number } | null
    const targetTop = typeof state?.restoreScrollY === 'number' ? state.restoreScrollY : 0
    window.scrollTo({ top: targetTop, left: 0, behavior: 'instant' })
  }, [location.pathname, location.state])

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground transition-colors duration-(--transition-normal)">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60
                   focus:rounded-(--radius-button) focus:bg-primary focus:px-4 focus:py-2
                   focus:text-sm focus:font-medium focus:text-on-primary"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-(--container-width) flex-1 px-4 focus:outline-none sm:px-6 lg:px-8"
      >
        <motion.div
          key={location.pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
