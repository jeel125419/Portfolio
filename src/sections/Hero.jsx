import { profile } from '../data/profile.js'
import { OrbitVisual } from '../components/OrbitVisual.jsx'
import { Button } from '../components/ui/Button.jsx'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="py-14 md:py-24"
    >
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-8 px-5 md:grid-cols-[1fr_auto] md:gap-14 md:px-8">
        {/* Orbit visual: above text on mobile, right column on desktop */}
        <div className="order-1 md:order-2">
          <OrbitVisual className="h-28 w-28 sm:h-36 sm:w-36 md:h-68 md:w-68" />
        </div>

        {/* Text column */}
        <div className="hero-enter order-2 max-w-[640px] md:order-1">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink"
          >
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-accent md:text-xl">
            {profile.role}
          </p>
          <p className="mt-4 max-w-[520px] text-base leading-[1.65] text-muted md:text-lg">
            {profile.pitch}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={profile.heroCta.primary.href} variant="primary">
              {profile.heroCta.primary.label}
            </Button>
            <Button
              href={profile.heroCta.secondary.href}
              variant="secondary"
              external
            >
              {profile.heroCta.secondary.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
