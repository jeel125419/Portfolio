import { profile } from '../data/profile.js'
import { Section } from '../components/layout/Section.jsx'
import { Button } from '../components/ui/Button.jsx'
import { ExternalLink } from '../components/ui/ExternalLink.jsx'

export function Contact() {
  const { id, title, subtitle, primaryCta, links } = profile.sections.contact

  return (
    <Section id={id} title={title} subtitle={subtitle} className="border-t border-line">
      <div className="rounded-[12px] border border-line bg-surface p-6 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Button href={primaryCta.href} variant="primary">
              {primaryCta.label}
            </Button>
            <p className="mt-3 text-sm text-muted">
              <a
                href={primaryCta.href}
                className="font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {profile.email}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {links.map((link) => (
              <ExternalLink key={link.label} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
