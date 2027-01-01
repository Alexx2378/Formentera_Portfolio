import { useCallback, useEffect, useRef, useState } from 'react'
import {
  BadgeCheck,
  Check,
  CircleCheck,
  Copy,
  Download,
  ExternalLink,
  Info,
  Maximize2,
} from 'lucide-react'

import type { AchievementItem } from '../../data/achievements'

interface CertificateCardProps {
  item: AchievementItem
  onPreview?: () => void
}

/**
 * Editorial credential card supporting both:
 * - Official certificate covers (with click-to-enlarge preview and native PDF download)
 * - Verified examination qualifications awaiting official certificate issuance
 *   (with a clean qualification visual, examinee details, copyable examinee number,
 *   Passed status badge, and official verification link)
 */
export default function CertificateCard({ item, onPreview }: CertificateCardProps) {
  const isFeatured = Boolean(item.featured)
  const [copiedExamineeNumber, setCopiedExamineeNumber] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyExamineeNumber = useCallback(async () => {
    if (!item.examineeNumber) return
    try {
      await navigator.clipboard.writeText(item.examineeNumber)
      setCopiedExamineeNumber(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedExamineeNumber(false)
      }, 2000)
    } catch {
      setCopiedExamineeNumber(false)
    }
  }, [item.examineeNumber])

  const coverVisual = item.certificateImage ? (
    <button
      type="button"
      onClick={onPreview}
      aria-label={`View enlarged certificate: ${item.title}`}
      className={`group relative block w-full overflow-hidden bg-background/60 text-left focus-visible:outline-offset-[-2px] ${
        isFeatured
          ? 'border-b border-border lg:h-full lg:border-r lg:border-b-0'
          : 'border-b border-border'
      }`}
    >
      <div className="aspect-3/2 w-full overflow-hidden p-3 sm:p-4 lg:h-full">
        <img
          src={item.certificateImage.src}
          alt={item.certificateImage.alt}
          width={item.certificateImage.width}
          height={item.certificateImage.height}
          loading="lazy"
          decoding="async"
          className="size-full rounded-lg object-contain transition-transform
                     duration-(--transition-slow) ease-out group-hover:scale-[1.02]
                     motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 inline-flex size-9 items-center justify-center
                   rounded-full border border-border/80 bg-background/85 text-foreground opacity-0
                   backdrop-blur-sm transition-opacity duration-(--transition-fast)
                   group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Maximize2 size={15} strokeWidth={1.75} />
      </span>
    </button>
  ) : item.qualificationVisual ? (
    <div
      className={`relative flex aspect-3/2 w-full flex-col items-center justify-center bg-background p-6 text-center ${
        isFeatured
          ? 'border-b border-border lg:aspect-auto lg:h-full lg:min-h-64 lg:border-r lg:border-b-0'
          : 'border-b border-border'
      }`}
    >
      <span className="flex size-12 items-center justify-center rounded-full border border-accent-text/35 bg-surface text-primary">
        <BadgeCheck size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>

      <p className="mt-4 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {item.qualificationVisual.code}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-primary">
        {item.qualificationVisual.issuerShort}
      </p>
      <p className="mt-1.5 text-xs text-accent-text">{item.qualificationVisual.subtitle}</p>
    </div>
  ) : null

  return (
    <article
      className={`overflow-hidden rounded-(--radius-card) border border-border bg-surface
                  shadow-(--shadow-card) transition-[border-color,transform] duration-(--transition-normal)
                  hover:-translate-y-0.5 hover:border-primary/45
                  motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                    isFeatured
                      ? 'grid grid-cols-1 md:col-span-2 lg:grid-cols-12'
                      : 'flex h-full flex-col'
                  }`}
    >
      {coverVisual && <div className={isFeatured ? 'lg:col-span-5' : ''}>{coverVisual}</div>}

      <div className={`flex flex-1 flex-col p-6 ${isFeatured ? 'sm:p-8 lg:col-span-7' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <div className="flex flex-wrap items-center gap-2">
            {item.credentialType && (
              <span className="font-medium uppercase tracking-[0.12em] text-primary">
                {item.credentialType}
              </span>
            )}
            {item.status && (
              <span className="inline-flex items-center gap-1 rounded-full border border-success/40 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                <CircleCheck size={12} strokeWidth={2} className="text-success" aria-hidden="true" />
                {item.status}
              </span>
            )}
          </div>
          {item.date && <span className="tabular-nums">{item.date}</span>}
        </div>

        <h3
          className={`mt-3 font-heading font-semibold tracking-tight text-foreground ${
            isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {item.title}
        </h3>

        <p className="mt-2 text-sm text-muted">
          {item.issuer}
          {item.institution ? ` · ${item.institution}` : ''}
        </p>

        {item.description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.description}</p>
        )}

        {/* Structured examinee verification details */}
        {(item.examineeName || item.examineeNumber) && (
          <dl className="mt-5 grid grid-cols-1 gap-4 rounded-(--radius-button) border border-border bg-background/60 p-4 sm:grid-cols-2">
            {item.examineeName && (
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                  Examinee Name
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{item.examineeName}</dd>
              </div>
            )}

            {item.examineeNumber && (
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                  Examinee Number
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-medium tracking-wide text-foreground">
                    {item.examineeNumber}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyExamineeNumber}
                    aria-label="Copy examinee number"
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-surface
                               px-2 py-0.5 text-[11px] font-medium text-muted transition-colors
                               duration-(--transition-fast) hover:border-primary/50 hover:text-foreground
                               focus-visible:outline-offset-2"
                  >
                    {copiedExamineeNumber ? (
                      <>
                        <Check size={12} strokeWidth={2} className="text-success" aria-hidden="true" />
                        <span className="text-foreground">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>
            )}
          </dl>
        )}

        {/* Compact secondary verification note */}
        {item.verificationNote && (
          <div className="mt-4 flex items-start gap-2.5 rounded-(--radius-button) border border-border/80 bg-background/45 px-3.5 py-2.5 text-xs leading-relaxed text-muted">
            <Info size={14} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
            <p>{item.verificationNote}</p>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {item.verificationUrl && (
            <a
              href={item.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-(--radius-button) bg-primary px-4 py-2
                         text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                         hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
            >
              {item.verificationLabel ?? 'Verify Credential'}
              <ExternalLink
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}

          {item.certificateImage && onPreview && (
            <button
              type="button"
              onClick={onPreview}
              className={`inline-flex items-center gap-2 rounded-(--radius-button) px-4 py-2 text-sm font-medium
                          transition-colors duration-(--transition-fast) focus-visible:outline-offset-2 active:scale-[0.98]
                          ${
                            item.verificationUrl
                              ? 'border border-border text-foreground hover:border-primary/50 hover:bg-surface-hover'
                              : 'bg-primary text-on-primary hover:bg-primary-hover'
                          }`}
            >
              <Maximize2 size={15} strokeWidth={1.75} aria-hidden="true" />
              View Certificate
            </button>
          )}

          {item.pdf && (
            <a
              href={item.pdf.src}
              download={item.pdf.downloadFilename}
              className="inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                         px-4 py-2 text-sm font-medium text-foreground transition-colors
                         duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                         focus-visible:outline-offset-2 active:scale-[0.98]"
            >
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              Download PDF
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
