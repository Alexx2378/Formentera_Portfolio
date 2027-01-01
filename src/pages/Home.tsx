import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { siteConfig } from '../config/site'
import { detailWorks, graphicCollections } from '../data/works'
import { revealTransition } from '../utils/works'
import Reveal from '../components/animations/Reveal'
import FrontendProjectCard from '../components/works/FrontendProjectCard'
import GraphicCollectionCard from '../components/works/GraphicCollectionCard'

const FEATURED_COLLECTION_SLUGS = ['events', 'witty-org-pubmats', 'about-ccs'] as const

export default function Home() {
  const reduceMotion = useReducedMotion()

  // Show LuminaGrid first as the flagship featured project, followed by other verified projects.
  const featuredProjects = [...detailWorks].sort((a, b) => {
    if (a.slug === 'luminagrid') return -1
    if (b.slug === 'luminagrid') return 1
    return 0
  })

  const featuredCollections = FEATURED_COLLECTION_SLUGS.map((slug) =>
    graphicCollections.find((col) => col.slug === slug),
  ).filter((col): col is NonNullable<typeof col> => Boolean(col))

  return (
    <div>
      {/* Hero section */}
      <section aria-label="Introduction" className="py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Introduction */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary sm:text-sm">
              Frontend Developer · UI/UX &amp; Graphic Designer
            </p>

            <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.75rem] lg:leading-[1.08]">
              Hi, I&apos;m Alexandra.
            </h1>

            <h2 className="mt-3 font-heading text-2xl font-medium tracking-tight text-primary sm:text-4xl md:text-5xl">
              Design with purpose.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Fourth-year BS Information Technology student focused on frontend development, UI/UX
              design, and graphic design—crafting clear, responsive interfaces and purposeful visual
              communication.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/works"
                className="group inline-flex items-center gap-2.5 rounded-(--radius-button) bg-primary
                           px-6 py-3 text-sm font-medium text-on-primary transition-colors
                           duration-(--transition-normal) hover:bg-primary-hover
                           focus-visible:outline-offset-2 active:scale-[0.98] sm:text-base"
              >
                Explore my work
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                           bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors
                           duration-(--transition-normal) hover:border-primary/50 hover:bg-surface-hover
                           focus-visible:outline-offset-2 active:scale-[0.98] sm:text-base"
              >
                Get in touch
              </Link>
            </div>
          </motion.div>

          {/* Right column: Editorial portrait */}
          <motion.figure
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.65, delay: 0.12 }
            }
            className="mx-auto w-full max-w-[280px] sm:max-w-[340px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]"
          >
            <div
              className="group relative rounded-(--radius-card) border border-border bg-surface p-2.5
                         shadow-(--shadow-card) transition-colors duration-(--transition-normal)
                         hover:border-primary/45 sm:p-3"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-6 w-6 rounded-tl-(--radius-card)
                           border-t-2 border-l-2 border-primary/50 opacity-70 transition-opacity
                           duration-(--transition-normal) group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-px -bottom-px h-6 w-6 rounded-br-(--radius-card)
                           border-r-2 border-b-2 border-primary/50 opacity-70 transition-opacity
                           duration-(--transition-normal) group-hover:opacity-100"
              />

              <div className="aspect-square overflow-hidden rounded-[calc(var(--radius-card)-6px)] bg-background">
                <img
                  src={siteConfig.profileImage.src}
                  alt={siteConfig.profileImage.alt}
                  width={siteConfig.profileImage.width}
                  height={siteConfig.profileImage.height}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="size-full object-cover object-top transition-transform
                             duration-(--transition-slow) ease-out group-hover:scale-[1.02]
                             motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </div>
          </motion.figure>
        </div>
      </section>

      {/* Featured Development & Systems Projects */}
      {featuredProjects.length > 0 && (
        <section
          aria-labelledby="featured-projects-heading"
          className="border-t border-border py-16 md:py-24"
        >
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="featured-projects-heading"
                className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Featured Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Selected web applications and interface systems built with clean structure and
                usability in mind.
              </p>
            </div>

            <Link
              to="/works"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary
                         transition-colors duration-(--transition-fast) hover:text-primary-hover
                         focus-visible:outline-offset-2"
            >
              View all works
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <div className="mt-12 flex flex-col divide-y divide-border">
            {featuredProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 0.06}
                className={index === 0 ? 'pb-12' : 'py-12 first:pt-0 last:pb-0'}
              >
                <FrontendProjectCard work={project} activeFilter="all" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Selected Graphic Design Collections */}
      {featuredCollections.length > 0 && (
        <section
          aria-labelledby="featured-graphics-heading"
          className="border-t border-border py-16 md:py-24"
        >
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="featured-graphics-heading"
                className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Visual Communication
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Curated publication materials, event campaigns, and organization graphics organized
                by collection.
              </p>
            </div>

            <Link
              to="/works?category=graphic-design"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary
                         transition-colors duration-(--transition-fast) hover:text-primary-hover
                         focus-visible:outline-offset-2"
            >
              All {graphicCollections.length} collections
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCollections.map((collection, index) => (
              <Reveal key={collection.slugPath} delay={index * 0.05}>
                <GraphicCollectionCard collection={collection} activeFilter="graphic-design" />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
