import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, Send } from 'lucide-react'

export type SendButtonState = 'idle' | 'submitting' | 'success'

interface SendMessageButtonProps {
  state: SendButtonState
}

/**
 * Interactive submit button featuring a paper-airplane (Lucide Send) flight
 * sequence on submit and a muted sage-green checkmark confirmation on success.
 */
export default function SendMessageButton({ state }: SendMessageButtonProps) {
  const reduceMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)

  const isSubmitting = state === 'submitting'
  const isSuccess = state === 'success'

  const label = isSubmitting ? 'Sending...' : isSuccess ? 'Message Sent.' : 'Send Message'

  return (
    <motion.button
      type="submit"
      disabled={isSubmitting}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={
        reduceMotion || isSubmitting || isSuccess ? undefined : { y: -1.5 }
      }
      whileTap={reduceMotion || isSubmitting ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`group relative inline-flex min-w-44 items-center justify-center gap-2.5 overflow-hidden
                  rounded-(--radius-button) px-6 py-3 text-sm font-medium
                  transition-[background-color,color,box-shadow] duration-(--transition-normal)
                  focus-visible:outline-offset-2 disabled:cursor-not-allowed
                  ${
                    isSuccess
                      ? 'bg-success text-on-success'
                      : 'bg-primary text-on-primary hover:bg-primary-hover hover:shadow-(--shadow-card)'
                  }`}
    >
      {/* Subtle diagonal sheen on hover (idle state only) */}
      {!reduceMotion && !isSubmitting && !isSuccess && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: isHovered ? '140%' : '-140%' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-on-primary/10"
        />
      )}

      {/* Label transition */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={label}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}
          className="relative"
        >
          {label}
        </motion.span>
      </AnimatePresence>

      {/* Icon stage: paper airplane flight / animated checkmark */}
      <span className="relative flex size-4 items-center justify-center" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          {isSuccess ? (
            <motion.span
              key="check"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.5, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={
                reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 24 }
              }
              className="flex"
            >
              <Check size={16} strokeWidth={2.25} />
            </motion.span>
          ) : (
            <motion.span
              key={isSubmitting ? 'flying' : 'idle'}
              initial={false}
              animate={
                isSubmitting
                  ? reduceMotion
                    ? { opacity: 0.65 }
                    : {
                        x: [0, -5, 34],
                        y: [0, 4, -28],
                        scale: [1, 0.94, 0.85],
                        opacity: [1, 1, 0],
                      }
                  : reduceMotion
                    ? { x: 0, y: 0, opacity: 1 }
                    : {
                        x: isHovered ? 3 : 0,
                        y: isHovered ? -3 : 0,
                        scale: 1,
                        opacity: 1,
                      }
              }
              transition={
                isSubmitting
                  ? reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.72, times: [0, 0.28, 1], ease: [0.22, 1, 0.36, 1] }
                  : { duration: 0.2, ease: 'easeOut' }
              }
              className="flex"
            >
              <Send size={15} strokeWidth={1.85} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  )
}
