export function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-badge-amber-bg px-2.5 py-0.5 text-xs font-medium text-badge-amber-text">
      {children}
    </span>
  )
}
