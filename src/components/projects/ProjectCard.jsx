import { projectMeta } from '../../data/projects.js'
import { Badge } from '../ui/Badge.jsx'
import { Button } from '../ui/Button.jsx'
import { ExternalLink } from '../ui/ExternalLink.jsx'
import { Tag } from '../ui/Tag.jsx'

export function ProjectCard({ project, variant = 'compact' }) {
  const isMl = variant === 'ml'
  const showProgressTodo = project.group === 'progress' && !project.features

  return (
    <article className="flex h-full flex-col rounded-[12px] border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(23,23,23,0.06)] md:p-6">
      {isMl && (
        <div className="mb-5 overflow-hidden rounded-[10px] border border-line bg-bg aspect-[16/10]">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
              <span className="font-display text-base font-semibold text-ink/70">
                {project.title}
              </span>
              <span className="mt-1 text-xs text-muted">
                {projectMeta.labels.screenshotPending}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        <h3 className="font-display text-xl font-semibold leading-[1.25] text-ink">
          {project.title}
        </h3>
        {project.badge && <Badge>{project.badge}</Badge>}
      </div>

      <p className="mt-2.5 text-sm leading-[1.65] text-muted sm:text-[0.95rem]">
        {project.summary}
      </p>

      {Array.isArray(project.features) && project.features.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-muted">
            {projectMeta.labels.featuresHeading}
          </p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-ink">
            {project.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {showProgressTodo && (
        <p className="mt-3 rounded-[8px] border border-dashed border-line bg-bg px-3 py-2 text-xs text-muted">
          {projectMeta.labels.progressTodo}
        </p>
      )}

      <ul
        className="mt-4 flex flex-wrap gap-2"
        aria-label={`${project.title} technologies`}
      >
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        {isMl ? (
          <div className="flex flex-wrap items-center gap-3">
            {project.live && (
              <Button href={project.live} variant="primary" external>
                {projectMeta.labels.liveDemo}
              </Button>
            )}
            <Button href={project.repo} variant="secondary" external>
              {projectMeta.labels.code}
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-5">
            {project.live && (
              <ExternalLink href={project.live}>
                {projectMeta.labels.liveDemo}
              </ExternalLink>
            )}
            <ExternalLink href={project.repo}>
              {projectMeta.labels.code}
            </ExternalLink>
          </div>
        )}

        {project.note && (
          <p className="mt-2.5 text-xs text-muted">{project.note}</p>
        )}
      </div>
    </article>
  )
}
