import { skillGroups, skillsMeta } from '../data/skills.js'
import { Section } from '../components/layout/Section.jsx'
import { Tag } from '../components/ui/Tag.jsx'

export function Skills() {
  return (
    <Section
      id={skillsMeta.id}
      title={skillsMeta.title}
      subtitle={skillsMeta.subtitle}
      className="border-t border-line"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-[12px] border border-line bg-surface p-5 md:p-6"
          >
            <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink">
              {group.label}
            </h3>
            <ul
              className="mt-4 flex flex-wrap gap-2"
              aria-label={`${group.label} skills`}
            >
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
