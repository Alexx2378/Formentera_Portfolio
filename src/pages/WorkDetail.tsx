import { Link, useLocation, useParams } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import {
  getCaseStudyBySlug,
  getCategory,
  getNextCaseStudy,
  getWorkPath,
} from '../data/works'
import { getWorksPath, type WorksLocationState } from '../utils/works'
import Reveal from '../components/animations/Reveal'
import ProjectLinks from '../components/ui/ProjectLinks'
import TagList from '../components/ui/TagList'
import WorkImageFrame from '../components/ui/WorkImageFrame'

export default function WorkDetail() {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const state = location.state as WorksLocationState | null
  const backPath = getWorksPath(state?.fromFilter)

  const work = getCaseStudyBySlug(slug)

  if (!work) {
    return (
      <section className="py-24">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">404</p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Project not found
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The project you are looking for does not exist or has not been published yet.
        </p>
        <Link
          to={backPath}
          className="mt-8 inline-flex items-center gap-2 rounded-(--radius-button) border border-border
                     px-4 py-2 text-sm font-medium text-foreground transition-colors
                     duration-(--transition-fast) hover:border-primary/50 hover:bg-surface"
        >
          <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          Back to Works
        </Link>
      </section>
    )
  }

  const categoryLabels = [
    ...work.categories
      .map((id) => getCategory(id)?.label)
      .filter((label): label is string => Boolean(label)),
    ...(work.domainLabels ?? []),
  ]

  const coverAspectRatio = work.cover ? `${work.cover.width} / ${work.cover.height}` : '16 / 10'
  const overviewParagraphs =
    work.overviewParagraphs && work.overviewParagraphs.length > 0
      ? work.overviewParagraphs
      : [work.overview ?? work.summary]

  const nextWork = getNextCaseStudy(work.slug)

  return (
    <article className="py-12 md:py-20">
      {/* Back navigation */}
      <Link
        to={backPath}
        className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-muted
                   transition-colors duration-(--transition-fast) hover:text-foreground
                   focus-visible:outline-offset-2"
      >
        <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
        Back to Works
      </Link>

      {/* Hero header */}
      <header className="mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="font-medium uppercase tracking-[0.14em] text-primary">
            {categoryLabels.join(' · ')}
          </span>
          {work.year && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{work.year}</span>
            </>
          )}
          {work.context && (
            <>
              <span aria-hidden="true">·</span>
              <span>{work.context}</span>
            </>
          )}
          {work.institution && (
            <>
              <span aria-hidden="true">·</span>
              <span>{work.institution}</span>
            </>
          )}
        </div>

        <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {work.title}
        </h1>

        {work.fullTitle && (
          <p className="mt-3 text-base font-medium leading-relaxed text-foreground/85 sm:text-lg">
            {work.fullTitle}
          </p>
        )}

        <div className="mt-5 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          {overviewParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {work.links.length > 0 && (
          <div className="mt-7 flex flex-col items-start gap-2">
            <ProjectLinks links={work.links} emphasizeFirst />
            {work.repositoryNote && (
              <p className="text-xs text-muted">{work.repositoryNote}</p>
            )}
          </div>
        )}
      </header>

      {/* Primary preview */}
      <Reveal className="mt-10 md:mt-14">
        <WorkImageFrame
          image={work.cover}
          aspectRatio={coverAspectRatio}
          placeholderLabel="Project cover screenshot pending"
          loading="eager"
        />
      </Reveal>

      {/* Role & Technologies summary strip */}
      <section
        aria-labelledby="section-role-contributions"
        className="mt-12 grid gap-10 border-y border-border py-10 md:grid-cols-12"
      >
        <div className="md:col-span-6">
          <h2
            id="section-role-contributions"
            className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            My Role &amp; Contributions
          </h2>
          {work.role && <p className="mt-2 text-sm font-medium text-primary">{work.role}</p>}
          {work.contributions && work.contributions.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
              {work.contributions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            !work.role && <p className="mt-3 text-sm text-muted">Role details pending.</p>
          )}
        </div>

        <div className="flex flex-col gap-6 md:col-span-6">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
              {work.systemTools ? 'Frontend Technologies' : 'Technologies & Tools'}
            </h2>
            <TagList
              tags={work.tools}
              label={work.systemTools ? 'Frontend technologies' : 'Technologies and tools'}
              className="mt-3"
            />
          </div>

          {work.systemTools && work.systemTools.length > 0 && (
            <div className="border-t border-border pt-6">
              <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                Overall System Technologies
              </h3>
              <TagList tags={work.systemTools} label="Overall system technologies" className="mt-3" />
            </div>
          )}
        </div>
      </section>

      {/* Team Collaboration breakdown (for collaborative projects) */}
      {work.teamRoles && work.teamRoles.length > 0 && (
        <Reveal className="mt-14">
          <section aria-labelledby="section-team">
            <h2
              id="section-team"
              className="font-heading text-2xl font-semibold tracking-tight text-foreground"
            >
              Team Collaboration
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Built as a collaborative capstone effort with clearly divided technical
              responsibilities across the team.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {work.teamRoles.map((member) => (
                <div
                  key={member.area}
                  className={`flex flex-col rounded-(--radius-card) border p-5 transition-colors duration-(--transition-fast) ${
                    member.isMyRole
                      ? 'border-primary/50 bg-surface'
                      : 'border-border bg-surface/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {member.area}
                    </h3>
                    {member.isMyRole && (
                      <span className="rounded-full border border-primary/40 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                        My Role
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{member.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* Structured detail sections */}
      <div className="mt-14 flex max-w-3xl flex-col gap-14">
        {/* Problem statement (shown when populated) */}
        {work.problem && (
          <Reveal>
            <section aria-labelledby="section-problem">
              <h2
                id="section-problem"
                className="font-heading text-2xl font-semibold tracking-tight text-foreground"
              >
                Problem Statement
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{work.problem}</p>
            </section>
          </Reveal>
        )}

        {/* Key features / highlights */}
        {work.highlights && work.highlights.length > 0 && (
          <Reveal>
            <section aria-labelledby="section-highlights">
              <h2
                id="section-highlights"
                className="font-heading text-2xl font-semibold tracking-tight text-foreground"
              >
                Key Features
              </h2>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-muted">
                {work.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        )}

        {/* Design & Development Process (shown when populated) */}
        {work.process && work.process.length > 0 && (
          <Reveal>
            <section aria-labelledby="section-process">
              <h2
                id="section-process"
                className="font-heading text-2xl font-semibold tracking-tight text-foreground"
              >
                Design &amp; Development Process
              </h2>
              <ol className="mt-6 space-y-6">
                {work.process.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-(--radius-card) border border-border bg-surface p-6"
                  >
                    <span className="text-xs font-medium tabular-nums text-primary">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        )}
      </div>

      {/* Screenshots & Final Output gallery */}
      {work.gallery && work.gallery.length > 0 && (
        <Reveal className="mt-16">
          <section aria-labelledby="section-gallery">
            <h2
              id="section-gallery"
              className="font-heading text-2xl font-semibold tracking-tight text-foreground"
            >
              Screenshots &amp; Final Output
            </h2>
            <div
              className={`mt-6 grid grid-cols-1 gap-6 ${
                work.gallery.length > 1 ? 'md:grid-cols-2' : ''
              }`}
            >
              {work.gallery.map((image) => (
                <figure key={image.src}>
                  <WorkImageFrame
                    image={image}
                    aspectRatio={`${image.width} / ${image.height}`}
                  />
                  {image.caption && (
                    <figcaption className="mt-2.5 text-xs text-muted">{image.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* Next project footer */}
      {nextWork && (
        <nav aria-label="Next project" className="mt-20 border-t border-border pt-10">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Next project</p>
          <Link
            to={getWorkPath(nextWork)}
            state={state}
            className="group mt-2 inline-flex items-center gap-3 font-heading text-2xl font-semibold
                       tracking-tight text-foreground transition-colors duration-(--transition-fast)
                       hover:text-primary focus-visible:outline-offset-4 sm:text-3xl"
          >
            {nextWork.title}
            <ArrowRight
              size={22}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-(--transition-fast) group-hover:translate-x-1"
            />
          </Link>
        </nav>
      )}
    </article>
  )
}
