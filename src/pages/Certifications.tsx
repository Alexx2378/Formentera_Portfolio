import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { certifications } from '../data/achievements'
import type { ArtworkWork } from '../types/work'
import { revealTransition } from '../utils/works'
import Reveal from '../components/animations/Reveal'
import CertificateCard from '../components/achievements/CertificateCard'
import ImageLightbox from '../components/ui/ImageLightbox'

export default function Certifications() {
  const reduceMotion = useReducedMotion()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const previewableItems = useMemo(
    () => certifications.filter((item) => Boolean(item.certificateImage)),
    [],
  )

  const lightboxArtworks: readonly ArtworkWork[] = useMemo(
    () =>
      previewableItems.map((item) => ({
        kind: 'artwork',
        slug: item.id,
        title: item.title,
        categories: ['graphic-design'],
        medium: item.credentialType ?? 'Certificate',
        context: [item.issuer, item.institution, item.date].filter(Boolean).join(' · '),
        aspectRatio: item.certificateImage
          ? `${item.certificateImage.width} / ${item.certificateImage.height}`
          : '3 / 2',
        image: item.certificateImage,
      })),
    [previewableItems],
  )

  const handleOpenPreview = useCallback(
    (id: string) => {
      const idx = previewableItems.findIndex((item) => item.id === id)
      if (idx >= 0) setLightboxIndex(idx)
    },
    [previewableItems],
  )

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), [])
  const handleNavigateLightbox = useCallback((index: number) => setLightboxIndex(index), [])

  return (
    <div className="py-16 md:py-24">
      {/* Editorial header */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.55 }}
        className="max-w-2xl"
      >
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">Credentials</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Certifications
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          Technical examination qualifications and completed IT course certificates.
        </p>
      </motion.header>

      {/* Verified Certifications & Credentials */}
      <Reveal className="mt-14">
        <section aria-labelledby="certifications-list-heading" className="border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-(--radius-button) border border-border bg-surface text-primary">
                <BadgeCheck size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2
                id="certifications-list-heading"
                className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                Verified Qualifications &amp; Course Certificates
              </h2>
            </div>

            <span className="text-xs font-medium tabular-nums text-muted">
              {certifications.length} {certifications.length === 1 ? 'credential' : 'credentials'}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {certifications.map((item) => (
              <CertificateCard
                key={item.id}
                item={item}
                onPreview={item.certificateImage ? () => handleOpenPreview(item.id) : undefined}
              />
            ))}
          </div>
        </section>
      </Reveal>

      {/* Subtle cross-navigation */}
      <Reveal className="mt-16 border-t border-border pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">
            Interested in my frontend development, UI/UX, and graphic design works?
          </p>
          <Link
            to="/works"
            className="group inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                       bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors
                       duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                       focus-visible:outline-offset-2"
          >
            Explore my work
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Reveal>

      {/* Shared accessible lightbox for enlarged certificate viewing */}
      <ImageLightbox
        items={lightboxArtworks}
        activeIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  )
}
