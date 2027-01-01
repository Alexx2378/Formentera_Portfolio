import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { revealTransition } from '../../utils/works'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Subtle fade-and-rise reveal that respects `prefers-reduced-motion`. */
export default function Reveal({ children, delay = 0, y = 14, className = '' }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={reduceMotion ? { duration: 0 } : { ...revealTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
