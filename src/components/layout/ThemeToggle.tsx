import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import type { Theme } from '../../hooks/useTheme'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
  className?: string
}

export default function ThemeToggle({
  theme,
  onToggle,
  className = '',
}: ThemeToggleProps) {
  const reduceMotion = useReducedMotion()
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${nextTheme} mode`

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className={`relative inline-flex size-10 items-center justify-center overflow-hidden
                  rounded-(--radius-button) border border-border bg-surface text-foreground
                  transition-colors duration-(--transition-normal)
                  hover:bg-surface-hover hover:border-primary/40
                  focus-visible:outline-offset-2 active:scale-[0.97] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={reduceMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
          className="flex"
          aria-hidden="true"
        >
          {theme === 'dark' ? (
            <Sun size={18} strokeWidth={1.75} />
          ) : (
            <Moon size={18} strokeWidth={1.75} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
