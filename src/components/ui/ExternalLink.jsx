export function ExternalLink({ href, className = '', children, ...props }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-[#2E278E] ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 11L11 5" />
        <path d="M6 5h5v5" />
      </svg>
    </a>
  )
}
