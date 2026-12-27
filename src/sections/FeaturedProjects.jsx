import { projectMeta, projects } from '../data/projects.js'
import { Section } from '../components/layout/Section.jsx'
import { FeaturedCard } from '../components/projects/FeaturedCard.jsx'

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.group === 'featured')

  if (featured.length === 0) return null

  return (
    <Section
      id={projectMeta.featured.id}
      title={projectMeta.featured.title}
      subtitle={projectMeta.featured.subtitle}
      className="border-t border-line"
    >
      <div className="flex flex-col gap-6 md:gap-8">
        {featured.map((project, index) => (
          <FeaturedCard
            key={project.id}
            project={project}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </Section>
  )
}
