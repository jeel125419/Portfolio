import { projectMeta, projects } from '../data/projects.js'
import { Section } from '../components/layout/Section.jsx'
import { ProjectCard } from '../components/projects/ProjectCard.jsx'
import { ProjectGroup } from '../components/projects/ProjectGroup.jsx'

export function MoreProjects() {
  const more = projects.filter((project) => project.group === 'more')
  const inProgress = projects.filter((project) => project.group === 'progress')

  if (more.length === 0 && inProgress.length === 0) return null

  return (
    <Section
      id={projectMeta.more.id}
      title={projectMeta.more.title}
      subtitle={projectMeta.more.subtitle}
      className="border-t border-line"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-8">
        {more.length > 0 && (
          <ProjectGroup title={projectMeta.more.groups.more}>
            {more.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="compact"
              />
            ))}
          </ProjectGroup>
        )}

        {inProgress.length > 0 && (
          <ProjectGroup title={projectMeta.more.groups.progress}>
            {inProgress.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="compact"
              />
            ))}
          </ProjectGroup>
        )}
      </div>
    </Section>
  )
}
