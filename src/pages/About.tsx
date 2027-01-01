import { Link } from 'react-router'
import { ArrowUpRight, Code, GraduationCap, Palette, PenTool, Wrench } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { siteConfig } from '../config/site'
import { revealTransition } from '../utils/works'
import Reveal from '../components/animations/Reveal'
import TagList from '../components/ui/TagList'

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code,
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Bootstrap',
      'Responsive Web Design',
    ],
  },
  {
    title: 'UI/UX Design',
    icon: PenTool,
    items: [
      'Figma',
      'Wireframing',
      'Prototyping',
      'Interface Design',
      'Design Systems',
      'User-Centered Design',
    ],
  },
  {
    title: 'Graphic Design',
    icon: Palette,
    items: [
      'Publication Materials',
      'Visual Branding',
      'Event Posters',
      'Social Media Graphics',
      'Typography',
      'Layout Design',
    ],
  },
  {
    title: 'Development Tools',
    icon: Wrench,
    items: ['Git & GitHub', 'Vite', 'Leaflet.js'],
  },
] as const

const focusAreas = [
  {
    title: 'Frontend Development',
    description:
      'Building clean, responsive, and accessible web interfaces with HTML, CSS, JavaScript, React, TypeScript, and Tailwind CSS.',
  },
  {
    title: 'UI/UX Design',
    description:
      'Structuring user-centered workflows, wireframes, interactive prototypes, and cohesive design systems in Figma.',
  },
  {
    title: 'Graphic Design',
    description:
      'Creating publication materials, event posters, branding assets, and social media graphics with strong typography and layout hierarchy.',
  },
] as const

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="py-16 md:py-24">
      {/* Editorial page header */}
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { ...revealTransition, duration: 0.55 }}
        className="max-w-3xl"
      >
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">About</p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Combining frontend craft, interface design, and visual communication.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          I&apos;m {siteConfig.fullName}, a fourth-year BS Information Technology student aspiring
          to grow as a Frontend Developer, UI/UX Designer, and Graphic Designer. I focus on turning
          ideas into clear, responsive interfaces and cohesive visual designs.
        </p>
      </motion.header>

      {/* Bento layout */}
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* Core Specializations */}
        <Reveal className="md:col-span-7">
          <section
            aria-labelledby="about-focus-heading"
            className="flex h-full flex-col justify-between rounded-(--radius-card) border border-border bg-surface p-6 sm:p-8"
          >
            <div>
              <h2
                id="about-focus-heading"
                className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                Core Specializations
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                My work centers on the user-facing side of digital products—from visual concepts and
                prototypes to responsive frontend implementation.
              </p>

              <div className="mt-7 divide-y divide-border border-t border-border">
                {focusAreas.map((area) => (
                  <div key={area.title} className="py-4 last:pb-0">
                    <h3 className="font-heading text-base font-medium text-foreground">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{area.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* Education & OJT Availability */}
        <Reveal delay={0.06} className="flex flex-col gap-6 md:col-span-5">
          <section
            aria-labelledby="about-education-heading"
            className="rounded-(--radius-card) border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-(--radius-button) border border-border bg-background text-primary">
                <GraduationCap size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2
                id="about-education-heading"
                className="font-heading text-xl font-semibold tracking-tight text-foreground"
              >
                Education
              </h2>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <p className="font-heading text-base font-semibold text-foreground">
                Bachelor of Science in Information Technology
              </p>
              <p className="mt-1 text-sm text-primary">
                University of Cebu · Fourth-Year Student
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Building practical experience across web interface development, UI/UX design, and
                graphic design projects.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="about-opportunities-heading"
            className="flex flex-1 flex-col justify-between rounded-(--radius-card) border border-border bg-surface p-6 sm:p-8"
          >
            <div>
              <h2
                id="about-opportunities-heading"
                className="font-heading text-xl font-semibold tracking-tight text-foreground"
              >
                Seeking OJT Opportunities
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Open to on-the-job training roles in frontend development, UI/UX design, or graphic
                design where I can contribute to real-world interfaces and continue learning from
                experienced teams.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/works"
                className="group inline-flex items-center gap-2 rounded-(--radius-button) bg-primary px-4 py-2
                           text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                           hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
              >
                Explore my work
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                           px-4 py-2 text-sm font-medium text-foreground transition-colors
                           duration-(--transition-fast) hover:border-primary/50 hover:bg-surface-hover
                           focus-visible:outline-offset-2 active:scale-[0.98]"
              >
                Get in touch
              </Link>
            </div>
          </section>
        </Reveal>

        {/* Skills & Technologies (4 categories) */}
        <Reveal delay={0.1} className="md:col-span-12">
          <section
            aria-labelledby="about-skills-heading"
            className="rounded-(--radius-card) border border-border bg-surface p-6 sm:p-8"
          >
            <h2
              id="about-skills-heading"
              className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
            >
              Skills &amp; Technologies
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Core frontend, design, and workflow tools applied across my web projects, interfaces,
              and visual communication works.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group) => {
                const Icon = group.icon
                return (
                  <div key={group.title} className="flex flex-col">
                    <div className="flex items-center gap-2.5">
                      <Icon size={16} strokeWidth={1.75} className="text-primary" aria-hidden="true" />
                      <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                        {group.title}
                      </h3>
                    </div>
                    <TagList tags={group.items} label={group.title} className="mt-4" />
                  </div>
                )
              })}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  )
}
