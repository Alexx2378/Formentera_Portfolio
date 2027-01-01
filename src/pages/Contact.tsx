import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Briefcase, Check, Copy, FolderGit2, Mail, Phone } from 'lucide-react'

import { siteConfig } from '../config/site'
import { revealTransition } from '../utils/works'
import ContactForm from '../components/contact/ContactForm'

export default function Contact() {
  const reduceMotion = useReducedMotion()
  const [copiedEmail, setCopiedEmail] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email)
      setCopiedEmail(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false)
      }, 2000)
    } catch {
      setCopiedEmail(false)
    }
  }, [])

  const { contact, github } = siteConfig

  return (
    <section aria-labelledby="contact-heading" className="py-16 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left column: Status, introduction & direct contact links */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.55 }}
          className="lg:col-span-5"
        >
          {/* Subtle availability indicator */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            <span>Open to OJT opportunities.</span>
          </div>

          <h1
            id="contact-heading"
            className="mt-6 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
          >
            Let&apos;s work together.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted">
            Have an opportunity, a project in mind, or simply want to connect? I&apos;d love to hear
            from you.
          </p>

          <ul className="mt-10 divide-y divide-border border-y border-border">
            {/* Email + Copy */}
            <li className="group flex items-start justify-between gap-3 py-4">
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-(--radius-button) border border-border bg-surface text-primary transition-colors duration-(--transition-fast) group-hover:border-primary/45">
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block break-all text-sm font-medium text-foreground transition-colors duration-(--transition-fast) hover:text-primary focus-visible:outline-offset-2"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-(--radius-button) border border-border
                           px-2.5 py-1.5 text-xs font-medium text-muted transition-colors duration-(--transition-fast)
                           hover:border-primary/50 hover:text-foreground focus-visible:outline-offset-2"
              >
                {copiedEmail ? (
                  <>
                    <Check size={13} strokeWidth={2} className="text-success" aria-hidden="true" />
                    <span className="text-foreground">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </li>

            {/* Phone */}
            <li className="group flex items-start gap-3.5 py-4">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-(--radius-button) border border-border bg-surface text-primary transition-colors duration-(--transition-fast) group-hover:border-primary/45">
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Phone</p>
                <a
                  href={contact.phoneHref}
                  className="mt-1 block text-sm font-medium tabular-nums text-foreground transition-colors duration-(--transition-fast) hover:text-primary focus-visible:outline-offset-2"
                >
                  {contact.phone}
                </a>
              </div>
            </li>

            {/* LinkedIn */}
            <li className="group flex items-start gap-3.5 py-4">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-(--radius-button) border border-border bg-surface text-primary transition-colors duration-(--transition-fast) group-hover:border-primary/45">
                <Briefcase size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  LinkedIn
                </p>
                {contact.linkedin.url ? (
                  <a
                    href={contact.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors duration-(--transition-fast) hover:text-primary focus-visible:outline-offset-2"
                  >
                    {contact.linkedin.name}
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {contact.linkedin.name}
                  </p>
                )}
              </div>
            </li>

            {/* GitHub */}
            <li className="group flex items-start gap-3.5 py-4">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-(--radius-button) border border-border bg-surface text-primary transition-colors duration-(--transition-fast) group-hover:border-primary/45">
                <FolderGit2 size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">GitHub</p>
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors duration-(--transition-fast) hover:text-primary focus-visible:outline-offset-2"
                >
                  github.com/{github.username}
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </li>
          </ul>
        </motion.div>

        {/* Right column: Contact form */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.6, delay: 0.1 }
          }
          className="lg:col-span-7"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
