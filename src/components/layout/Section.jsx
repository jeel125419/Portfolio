import { useEffect, useRef, useState } from 'react'

export function Section({
  id,
  title,
  subtitle,
  className = '',
  children,
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Immediately show when reduced motion is preferred or Observer unavailable
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const headingId = title ? `${id}-heading` : undefined

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      className={`section-reveal scroll-mt-20 py-16 md:py-24 ${
        isVisible ? 'is-visible' : ''
      } ${className}`.trim()}
    >
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        {(title || subtitle) && (
          <div className="mb-10 md:mb-12">
            {title && (
              <h2
                id={headingId}
                className="font-display text-[2rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink"
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 max-w-2xl text-base leading-[1.65] text-muted">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
