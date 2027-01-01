import { Link } from 'react-router'
import { ArrowUpRight, Code, GraduationCap, Palette, PenTool, Wrench } from 'lucide-react'

import { siteConfig } from '../config/site'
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

export default function About() {
  return (
    <div className="py-12 md:py-20">
      {/* Editorial bio + Education / OJT summary */}
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <header className="lg:col-span-7">
          <h1 className="font-heading text-[length:var(--text-page-title)] font-semibold leading-[1.12] tracking-tight text-foreground">
            About Me
          </h1>

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I&apos;m {siteConfig.fullName}, a fourth-year BS Information Technology student
              specializing in frontend development, UI/UX design, and graphic design.
            </p>
            <p>
              My focus is on building clean, responsive web interfaces and visual communication
              materials with clear hierarchy, consistent layout systems, and practical usability.
            </p>
          </div>
        </header>

        <aside className="rounded-(--radius-card) border border-border bg-surface p-6 sm:p-7 lg:col-span-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-(--radius-button) border border-border bg-background text-primary">
              <GraduationCap size={17} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Education</p>
              <p className="mt-1 font-heading text-base font-semibold text-foreground">
                BS in Information Technology
              </p>
              <p className="mt-0.5 text-sm text-primary">University of Cebu · Fourth Year</p>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              OJT Focus
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Open to on-the-job training roles in frontend development, UI/UX design, or graphic
              design.
            </p>

            <Link
              to="/contact"
              className="group mt-5 inline-flex min-h-10 items-center gap-2 rounded-(--radius-button) bg-primary px-4 py-2
                         text-sm font-medium text-on-primary transition-colors duration-(--transition-fast)
                         hover:bg-primary-hover focus-visible:outline-offset-2 active:scale-[0.98]"
            >
              Contact Me
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-(--transition-fast) group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </aside>
      </div>

      {/* Skills & Tools — open editorial grid without unnecessary nested cards */}
      <Reveal className="mt-16 border-t border-border pt-12">
        <section aria-labelledby="about-skills-heading">
          <h2
            id="about-skills-heading"
            className="font-heading text-[length:var(--text-section-title)] font-semibold tracking-tight text-foreground"
          >
            Skills &amp; Tools
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => {
              const Icon = group.icon
              return (
                <div key={group.title} className="flex flex-col">
                  <div className="flex items-center gap-2">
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
  )
}
