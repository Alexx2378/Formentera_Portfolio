import { Link } from 'react-router'
import { ArrowDown, ArrowRight, ArrowUpRight, Code, Palette, PenTool } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { detailWorks, getWorkPath, graphicCollections } from '../data/works'
import { revealTransition } from '../utils/works'
import Reveal from '../components/animations/Reveal'
import HeroPortrait from '../components/home/HeroPortrait'
import ProjectLinks from '../components/ui/ProjectLinks'
import WorkImageFrame from '../components/ui/WorkImageFrame'
import GraphicCollectionCard from '../components/works/GraphicCollectionCard'

const FEATURED_COLLECTION_SLUGS = ['events', 'witty-org-pubmats', 'about-ccs'] as const

const specializations = [
  {
    title: 'Frontend Development',
    icon: Code,
    description:
      'Building responsive, accessible web interfaces with clean structure and modern frontend tools.',
  },
  {
    title: 'UI/UX Design',
    icon: PenTool,
    description:
      'Designing intuitive user flows, wireframes, and cohesive interface systems focused on usability.',
  },
  {
    title: 'Graphic Design',
    icon: Palette,
    description:
      'Crafting publication materials, event posters, and visual branding with clear typography and hierarchy.',
  },
] as const

export default function Home() {
  const reduceMotion = useReducedMotion()

  const featuredProject =
    detailWorks.find((project) => project.slug === 'luminagrid') ?? detailWorks[0]

  const featuredCollections = FEATURED_COLLECTION_SLUGS.map((slug) =>
    graphicCollections.find((col) => col.slug === slug),
  ).filter((col): col is NonNullable<typeof col> => Boolean(col))

  const featuredCoverRatio = featuredProject?.cover
    ? `${featuredProject.cover.width} / ${featuredProject.cover.height}`
    : '16 / 10'

  return (
    <div>
      {/* Section 1 — Hero / Introduction (open asymmetrical layout) */}
      <section aria-label="Introduction" className="pt-10 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Introduction */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.5 }}
              className="font-heading text-[length:var(--text-hero)] font-semibold leading-[1.08] tracking-tight text-foreground"
            >
              Hi, I&apos;m Alexandra Formentera.
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { ...revealTransition, duration: 0.5, delay: 0.08 }
              }
              className="mt-3 font-heading text-2xl font-medium tracking-tight text-primary sm:text-3xl"
            >
              Frontend Developer &amp; Designer.
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { ...revealTransition, duration: 0.5, delay: 0.14 }
              }
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Creating thoughtful interfaces and meaningful visual experiences through design and
              technology.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { ...revealTransition, duration: 0.45, delay: 0.2 }
              }
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/works"
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-(--radius-button) bg-primary
                           px-5 py-2.5 text-sm font-medium text-on-primary transition-colors
                           duration-(--transition-fast) hover:bg-primary-hover
                           focus-visible:outline-offset-2 active:scale-[0.98] sm:px-6 sm:text-base"
              >
                Explore my work
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-(--radius-button) border border-border
                           bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors
                           duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                           focus-visible:outline-offset-2 active:scale-[0.98] sm:px-6 sm:text-base"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>

          {/* Right column: Editorial arch portrait with floating availability card */}
          <HeroPortrait />
        </div>

        {/* Subtle scroll cue to next section */}
        <div className="mt-12 flex justify-start sm:mt-16">
          <a
            href="#what-i-do"
            className="group inline-flex items-center gap-2 rounded-sm text-xs font-medium uppercase
                       tracking-[0.16em] text-muted transition-colors duration-(--transition-fast)
                       hover:text-foreground focus-visible:outline-offset-4"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-(--transition-fast) group-hover:translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>
      </section>

      {/* Section 2 — What I Do (contained 3-column bento strip) */}
      <section
        id="what-i-do"
        aria-labelledby="what-i-do-heading"
        className="scroll-mt-20 border-t border-border py-14 md:py-20"
      >
        <Reveal>
          <h2
            id="what-i-do-heading"
            className="font-heading text-[length:var(--text-section-title)] font-semibold tracking-tight text-foreground"
          >
            What I Do
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {specializations.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article
                  className="flex h-full flex-col rounded-(--radius-card) border border-border bg-surface p-6
                             transition-[border-color,transform] duration-(--transition-normal)
                             hover:-translate-y-0.5 hover:border-primary/45
                             motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
                >
                  <span className="flex size-10 items-center justify-center rounded-(--radius-button) border border-border bg-background text-primary">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Section 3 — Featured Project: LuminaGrid (open editorial showcase) */}
      {featuredProject && (
        <section
          aria-labelledby="featured-project-heading"
          className="scroll-mt-20 border-t border-border py-14 md:py-20"
        >
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="featured-project-heading"
              className="font-heading text-[length:var(--text-section-title)] font-semibold tracking-tight text-foreground"
            >
              Featured Project
            </h2>

            <Link
              to="/works"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary
                         transition-colors duration-(--transition-fast) hover:text-primary-hover
                         focus-visible:outline-offset-2"
            >
              All works
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.05} className="mt-8">
            <article className="group">
              {/* Prominent full-width dashboard preview */}
              <Link
                to={getWorkPath(featuredProject)}
                state={{ fromFilter: 'all' }}
                aria-label={`View full details for ${featuredProject.title}`}
                className="block rounded-(--radius-card) focus-visible:outline-offset-4"
              >
                <WorkImageFrame
                  image={featuredProject.cover}
                  aspectRatio={featuredCoverRatio}
                  placeholderLabel="Project cover pending"
                  zoomOnHover
                  className="shadow-(--shadow-card) transition-colors duration-(--transition-normal) group-hover:border-primary/45"
                />
              </Link>

              {/* Editorial project overview + actions */}
              <div className="mt-7 grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted">
                    {featuredProject.year && (
                      <span className="tabular-nums font-medium text-primary">
                        {featuredProject.year}
                      </span>
                    )}
                    {featuredProject.context && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{featuredProject.context}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-foreground">Role: Frontend Developer</span>
                  </div>

                  <h3 className="mt-2.5 font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    <Link
                      to={getWorkPath(featuredProject)}
                      state={{ fromFilter: 'all' }}
                      className="rounded-sm transition-colors duration-(--transition-fast) hover:text-primary focus-visible:outline-offset-2"
                    >
                      {featuredProject.title}
                    </Link>
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {featuredProject.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end lg:pt-6">
                  <Link
                    to={getWorkPath(featuredProject)}
                    state={{ fromFilter: 'all' }}
                    className="group/cta inline-flex min-h-10 items-center gap-2 rounded-(--radius-button) bg-primary px-4 py-2
                               text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                               hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
                  >
                    View project details
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="transition-transform duration-(--transition-fast) group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </Link>

                  <ProjectLinks links={featuredProject.links} />
                </div>
              </div>
            </article>
          </Reveal>
        </section>
      )}

      {/* Section 4 — Visual Communication (open 3-column editorial album grid) */}
      {featuredCollections.length > 0 && (
        <section
          aria-labelledby="featured-graphics-heading"
          className="scroll-mt-20 border-t border-border py-14 md:py-20"
        >
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="featured-graphics-heading"
              className="font-heading text-[length:var(--text-section-title)] font-semibold tracking-tight text-foreground"
            >
              Visual Communication
            </h2>

            <Link
              to="/works?category=graphic-design"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary
                         transition-colors duration-(--transition-fast) hover:text-primary-hover
                         focus-visible:outline-offset-2"
            >
              View all collections
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCollections.map((collection, index) => (
              <Reveal key={collection.slugPath} delay={index * 0.06}>
                <GraphicCollectionCard collection={collection} activeFilter="graphic-design" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Section 5 — Contact Call to Action (contained minimal closing banner) */}
      <section aria-labelledby="home-cta-heading" className="border-t border-border py-14 md:py-20">
        <Reveal>
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-(--radius-card)
                       border border-border bg-surface p-7 shadow-(--shadow-card)
                       sm:p-10 md:flex-row md:items-center lg:p-12"
          >
            <div>
              <h2
                id="home-cta-heading"
                className="font-heading text-[length:var(--text-section-title)] font-semibold tracking-tight text-foreground"
              >
                Let&apos;s work together.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                Open to internship opportunities and creative collaborations.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-(--radius-button) bg-primary
                         px-6 py-3 text-sm font-medium text-on-primary transition-colors
                         duration-(--transition-fast) hover:bg-primary-hover
                         focus-visible:outline-offset-2 active:scale-[0.98] sm:text-base"
            >
              Get in touch
              <ArrowUpRight
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
