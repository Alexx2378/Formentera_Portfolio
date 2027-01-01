import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

import { siteConfig } from '../../config/site'
import { revealTransition } from '../../utils/works'

const MAX_TILT_DEG = 6.5

const tiltSpring = { stiffness: 210, damping: 24, mass: 0.6 } as const

/**
 * Editorial arch portrait with transparent cutout, theme-aware background shape,
 * subtle cursor-driven 3D tilt & layered depth on desktop, and a floating
 * availability status card positioned clear of the face.
 */
export default function HeroPortrait() {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  // Normalized pointer coordinates in [-0.5, 0.5]
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, tiltSpring)
  const smoothY = useSpring(pointerY, tiltSpring)

  // 3D rotation for main portrait frame (clamped to ~6.5deg)
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-MAX_TILT_DEG, MAX_TILT_DEG])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [MAX_TILT_DEG, -MAX_TILT_DEG])

  // Subtle multi-depth parallax for the background outline and floating status card
  const accentX = useTransform(smoothX, [-0.5, 0.5], [8, -8])
  const accentY = useTransform(smoothY, [-0.5, 0.5], [6, -6])
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-7, 7])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse' || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    pointerX.set(Math.max(-0.5, Math.min(0.5, nx)))
    pointerY.set(Math.max(-0.5, Math.min(0.5, ny)))
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={
        reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.6, delay: 0.14 }
      }
      className="mx-auto w-full max-w-[280px] pb-5 sm:max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]"
    >
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 950 }}
        className="relative"
      >
        <motion.div
          style={reduceMotion ? undefined : { rotateX, rotateY }}
          className="relative will-change-transform"
        >
          {/* Back layer: subtle offset arch outline (Warm Taupe in light, Dusty Blue in dark) */}
          <motion.div
            aria-hidden="true"
            style={reduceMotion ? undefined : { x: accentX, y: accentY }}
            className="pointer-events-none absolute -inset-x-2 top-3 -bottom-2 rounded-t-full
                       rounded-b-[20px] border border-portrait-accent/65 transition-colors
                       duration-(--transition-normal)"
          />

          {/* Main arch portrait stage with three-tone diagonal lighting gradient */}
          <div
            style={{
              background: 'linear-gradient(45deg, #02253D 0%, #2F496E 48%, #DCE8F1 100%)',
            }}
            className="relative aspect-[5/5.4] overflow-hidden rounded-t-full rounded-b-[20px]
                       border border-border/70 shadow-(--shadow-card)"
          >
            <img
              src={siteConfig.profileImage.src}
              alt={siteConfig.profileImage.alt}
              width={siteConfig.profileImage.width}
              height={siteConfig.profileImage.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="absolute inset-x-0 bottom-0 h-[94%] w-full object-contain object-bottom select-none"
            />
          </div>

          {/* Foreground layer: floating availability status card (positioned clear of the face) */}
          <motion.div
            style={reduceMotion ? undefined : { x: badgeX, y: badgeY }}
            className="absolute right-2 -bottom-4 z-10 inline-flex max-w-[calc(100%-1rem)] items-center gap-2.5
                       rounded-(--radius-button) border border-border bg-surface px-3.5 py-2.5
                       shadow-(--shadow-card) transition-colors duration-(--transition-normal)
                       sm:-right-3 sm:bottom-4"
          >
            <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
            <span className="text-xs font-medium text-foreground">
              Open to OJT opportunities.
            </span>
          </motion.div>
        </motion.div>
      </div>
    </motion.figure>
  )
}
