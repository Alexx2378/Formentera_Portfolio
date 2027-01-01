import { useId, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, CircleCheck, Info } from 'lucide-react'

import { siteConfig } from '../../config/site'
import SendMessageButton from './SendMessageButton'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

const inputBaseClass =
  'w-full rounded-(--radius-button) border bg-background px-4 py-3 text-sm text-foreground ' +
  'placeholder:text-muted/65 transition-[border-color,box-shadow] duration-(--transition-fast) ' +
  'focus:outline-none focus:ring-2'

function getInputClass(hasError: boolean): string {
  return `${inputBaseClass} ${
    hasError
      ? 'border-primary focus:border-primary focus:ring-primary/25'
      : 'border-border hover:border-primary/40 focus:border-primary focus:ring-primary/20'
  }`
}

export default function ContactForm() {
  const reduceMotion = useReducedMotion()
  const idPrefix = useId()
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const endpoint = (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() ?? ''

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    const field = name as keyof FormValues
    setValues((prev) => ({ ...prev, [field]: value }))

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status === 'error' || status === 'unconfigured' || status === 'success') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  function buildMailtoFallback(): string {
    const subject = values.subject.trim() || 'Portfolio Inquiry'
    const bodyLines = [
      values.message.trim(),
      '',
      `From: ${values.name.trim()} (${values.email.trim()})`,
    ].filter(Boolean)
    const params = new URLSearchParams({
      subject,
      body: bodyLines.join('\n'),
    })
    return `mailto:${siteConfig.contact.email}?${params.toString()}`
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // Prevent duplicate submissions while a request is already in flight.
    if (status === 'submitting') return

    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    // Never simulate a successful submission when no delivery endpoint is configured.
    if (!endpoint) {
      setStatus('unconfigured')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `[Portfolio] ${values.subject.trim()}`,
        }),
      })

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>
        } | null
        const detail = data?.errors?.map((item) => item.message).filter(Boolean).join(' ')
        throw new Error(detail || 'Unable to deliver your message right now. Please try again.')
      }

      setStatus('success')
      setValues(INITIAL_VALUES)
      setErrors({})
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'A network error occurred while sending your message. Please try again.',
      )
    }
  }

  const nameId = `${idPrefix}-name`
  const emailId = `${idPrefix}-email`
  const subjectId = `${idPrefix}-subject`
  const messageId = `${idPrefix}-message`
  const isSubmitting = status === 'submitting'
  const buttonState =
    status === 'submitting' ? 'submitting' : status === 'success' ? 'success' : 'idle'

  return (
    <div className="rounded-(--radius-card) border border-border bg-surface p-6 shadow-(--shadow-card) sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor={nameId} className="text-sm font-medium text-foreground">
              Full Name <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={handleChange}
              placeholder="Juan Dela Cruz"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${nameId}-error` : undefined}
              disabled={isSubmitting}
              className={getInputClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p id={`${nameId}-error`} role="alert" className="text-xs font-medium text-primary">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="flex flex-col gap-2">
            <label htmlFor={emailId} className="text-sm font-medium text-foreground">
              Email Address <span className="text-primary" aria-hidden="true">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={handleChange}
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              disabled={isSubmitting}
              className={getInputClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p id={`${emailId}-error`} role="alert" className="text-xs font-medium text-primary">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-2">
          <label htmlFor={subjectId} className="text-sm font-medium text-foreground">
            Subject <span className="text-primary" aria-hidden="true">*</span>
          </label>
          <input
            id={subjectId}
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={handleChange}
            placeholder="OJT Opportunity / Project Inquiry"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? `${subjectId}-error` : undefined}
            disabled={isSubmitting}
            className={getInputClass(Boolean(errors.subject))}
          />
          {errors.subject && (
            <p id={`${subjectId}-error`} role="alert" className="text-xs font-medium text-primary">
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor={messageId} className="text-sm font-medium text-foreground">
            Message <span className="text-primary" aria-hidden="true">*</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={handleChange}
            placeholder="Share details about an OJT role, project idea, or how we can work together..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            disabled={isSubmitting}
            className={`${getInputClass(Boolean(errors.message))} resize-y`}
          />
          {errors.message && (
            <p id={`${messageId}-error`} role="alert" className="text-xs font-medium text-primary">
              {errors.message}
            </p>
          )}
        </div>

        {/* Status feedback */}
        <AnimatePresence mode="wait">
          {status === 'success' && (
            <motion.div
              key="success"
              role="status"
              aria-live="polite"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="flex items-start gap-3 rounded-(--radius-button) border border-success/40 bg-background/80 p-4 text-sm text-foreground"
            >
              <CircleCheck
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-success"
              />
              <div>
                <p className="font-medium">Message Sent.</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Thank you for reaching out. I will review your message and get back to you soon.
                </p>
              </div>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              key="error"
              role="alert"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="flex items-start gap-3 rounded-(--radius-button) border border-border bg-background/80 p-4 text-sm text-foreground"
            >
              <Info
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-primary"
              />
              <div>
                <p className="font-medium">Message could not be sent.</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{errorMessage}</p>
                <a
                  href={buildMailtoFallback()}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  Open pre-filled email instead
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}

          {status === 'unconfigured' && (
            <motion.div
              key="unconfigured"
              role="alert"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="flex items-start gap-3 rounded-(--radius-button) border border-border bg-background/80 p-4 text-sm text-foreground"
            >
              <Info
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-primary"
              />
              <div>
                <p className="font-medium">Online form delivery is not connected yet.</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Your message was not sent automatically. You can send it directly using your email
                  app with your details pre-filled:
                </p>
                <a
                  href={buildMailtoFallback()}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-(--radius-button) border border-primary/50
                             px-3 py-1.5 text-xs font-medium text-primary transition-colors
                             duration-(--transition-fast) hover:bg-primary hover:text-on-primary"
                >
                  Send via email client
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Send Message button + direct email alternative */}
        <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SendMessageButton state={buttonState} />

          <p className="text-xs leading-relaxed text-muted">
            Or email{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="break-all font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-(--transition-fast) hover:text-primary hover:decoration-primary"
            >
              {siteConfig.contact.email}
            </a>
          </p>
        </div>
      </form>
    </div>
  )
}
