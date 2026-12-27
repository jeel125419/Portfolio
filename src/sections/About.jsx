import { profile } from '../data/profile.js'
import { Section } from '../components/layout/Section.jsx'

export function About() {
  const { id, title, details } = profile.sections.about

  return (
    <Section id={id} title={title} className="border-t border-line">
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <p className="text-base leading-[1.75] text-ink md:text-lg">
            {profile.about}
          </p>
        </div>

        <dl className="space-y-4 rounded-[12px] border border-line bg-surface p-5 md:col-span-5 md:p-6">
          {details.map((item) => (
            <div key={item.label} className="border-b border-line pb-4 last:border-b-0 last:pb-0">
              <dt className="text-xs font-medium uppercase tracking-[0.06em] text-muted">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-medium leading-[1.5] text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
