import { profile } from '../../data/profile.js'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>
          &copy; {year} {profile.name}
        </p>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6">
          {profile.footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="font-medium text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
