import { useCallback, useMemo, useState } from 'react'

import { certifications } from '../data/achievements'
import type { ArtworkWork } from '../types/work'
import Reveal from '../components/animations/Reveal'
import CertificateCard from '../components/achievements/CertificateCard'
import ImageLightbox from '../components/ui/ImageLightbox'

export default function Certifications() {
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
    <div className="py-12 md:py-20">
      {/* Editorial header */}
      <header className="max-w-2xl">
        <h1 className="font-heading text-[length:var(--text-page-title)] font-semibold leading-[1.12] tracking-tight text-foreground">
          Certifications
        </h1>
      </header>

      {/* Credentials grid */}
      <Reveal className="mt-8 border-t border-border pt-10">
        <section aria-label="Certifications and credentials">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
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
