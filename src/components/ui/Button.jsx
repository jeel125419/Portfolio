const baseStyles =
  'inline-flex min-h-[44px] items-center justify-center rounded-[10px] px-5 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap'

const variantStyles = {
  primary: 'bg-accent text-white hover:bg-[#2E278E]',
  secondary:
    'border border-line bg-surface text-ink hover:border-ink/30 hover:bg-bg',
}

export function Button({
  variant = 'primary',
  href,
  external = false,
  className = '',
  children,
  ...props
}) {
  const classes = `${baseStyles} ${variantStyles[variant] ?? variantStyles.primary} ${className}`.trim()

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
