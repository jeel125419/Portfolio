import { useState } from 'react'
import { projectMeta } from '../../data/projects.js'
import { Badge } from '../ui/Badge.jsx'
import { Button } from '../ui/Button.jsx'
import { Tag } from '../ui/Tag.jsx'
import { CaseStudy } from './CaseStudy.jsx'

export function FeaturedCard({ project, reverse = false }) {
  const [expanded, setExpanded] = useState(false)
  const caseStudyId = `case-study-${project.id}`

  return (
    <article className="rounded-[12px] border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(23,23,23,0.06)] md:p-7">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8">
        {/* Media column */}
        <div
          className={`md:col-span-6 ${reverse ? 'md:order-2' : 'md:order-1'}`}
        >
          <div className="overflow-hidden rounded-[10px] border border-line bg-bg aspect-[16/10]">
            {project.image ? (
              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                width="1200"
                height="750"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                <span className="font-display text-lg font-semibold text-ink/70">
                  {project.title}
                </span>
                <span className="mt-1 text-xs text-muted">
                  {projectMeta.labels.screenshotPending}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Text column */}
        <div
          className={`flex flex-col md:col-span-6 ${
            reverse ? 'md:order-1' : 'md:order-2'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-2xl font-semibold leading-[1.2] text-ink">
              {project.title}
            </h3>
            {project.badge && <Badge>{project.badge}</Badge>}
          </div>

          <p className="mt-3 text-base leading-[1.65] text-muted">
            {project.summary}
          </p>

          {Array.isArray(project.features) && project.features.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-[0.06em] text-muted">
                {projectMeta.labels.featuresHeading}
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-ink">
                {project.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`${project.title} technologies`}
          >
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.live && (
              <Button href={project.live} variant="primary" external>
                {projectMeta.labels.live}
              </Button>
            )}
            <Button href={project.repo} variant="secondary" external>
              {projectMeta.labels.code}
            </Button>
            {project.caseStudy && (
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={caseStudyId}
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex min-h-[44px] cursor-pointer items-center px-2 text-sm font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-[#2E278E] hover:decoration-accent"
              >
                {expanded
                  ? projectMeta.labels.hideCaseStudy
                  : projectMeta.labels.readCaseStudy}
              </button>
            )}
          </div>

          {project.note && (
            <p className="mt-3 text-xs text-muted">{project.note}</p>
          )}
        </div>
      </div>

      {project.caseStudy && expanded && (
        <CaseStudy id={caseStudyId} caseStudy={project.caseStudy} />
      )}
    </article>
  )
}
