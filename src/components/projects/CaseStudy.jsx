import { projectMeta } from '../../data/projects.js'

export function CaseStudy({ id, caseStudy }) {
  return (
    <div
      id={id}
      className="mt-6 rounded-[10px] border border-line bg-bg p-5 text-sm leading-[1.65]"
    >
      {caseStudy ? (
        <dl className="grid gap-4 sm:grid-cols-2">
          {projectMeta.labels.caseStudyFields.map(({ key, label }) => (
            <div key={key}>
              <dt className="font-medium text-ink">{label}</dt>
              <dd className="mt-1 text-muted">{caseStudy[key]}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-muted">{projectMeta.labels.caseStudyTodo}</p>
      )}
    </div>
  )
}
