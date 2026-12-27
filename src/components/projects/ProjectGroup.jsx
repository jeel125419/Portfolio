export function ProjectGroup({ title, className = '', children }) {
  return (
    <div className="flex flex-col">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-[0.08em] text-muted">
        {title}
      </h3>
      <div className={`grid flex-1 grid-cols-1 gap-5 ${className}`.trim()}>
        {children}
      </div>
    </div>
  )
}
