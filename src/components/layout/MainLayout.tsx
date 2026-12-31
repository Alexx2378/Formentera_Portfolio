import { Link, NavLink, Outlet } from 'react-router'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Works', path: '/works' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Contact', path: '/contact' },
]

export default function MainLayout() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen flex flex-col
                    bg-background text-foreground
                    transition-colors duration-300">

      {/* Navigation */}
      <header className="border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 py-5
                        flex flex-wrap items-center
                        justify-between gap-5">

          <Link
            to="/"
            className="font-heading text-2xl font-bold"
          >
            af.
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-5"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-300 ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-muted hover:text-foreground'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${
              theme === 'dark' ? 'light' : 'dark'
            } mode`}
            className="rounded-xl border border-border
                       bg-surface p-3
                       hover:bg-surface-hover
                       transition-colors duration-300"
          >
            {theme === 'dark'
              ? <Sun size={20} />
              : <Moon size={20} />}
          </button>

        </div>
      </header>

      {/* Page content */}
      <main className="flex-1 w-full max-w-[1280px]
                       mx-auto px-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-[1280px] mx-auto
                        px-6 py-6 text-sm text-muted">
          © {new Date().getFullYear()} Alexandra Formentera.
          All rights reserved.
        </div>
      </footer>

    </div>
  )
}