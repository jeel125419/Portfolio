import { projectMeta, projects } from '../data/projects.js'
import { Section } from '../components/layout/Section.jsx'
import { ProjectCard } from '../components/projects/ProjectCard.jsx'

export function MachineLearning() {
  const mlProjects = projects.filter((project) => project.group === 'ml')

  if (mlProjects.length === 0) return null

  return (
    <Section
      id={projectMeta.ml.id}
      title={projectMeta.ml.title}
      subtitle={projectMeta.ml.subtitle}
      className="border-t border-line"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {mlProjects.map((project) => (
          <ProjectCard key={project.id} project={project} variant="ml" />
        ))}
      </div>
    </Section>
  )
}
