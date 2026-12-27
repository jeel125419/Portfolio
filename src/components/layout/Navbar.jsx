import { useEffect, useState } from 'react'
import { profile } from '../../data/profile.js'
import { Button } from '../ui/Button.jsx'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-5 md:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-[-0.01em] text-ink hover:text-accent transition-colors"
          onClick={closeMenu}
        >
          {profile.name}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {profile.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <Button
            href={profile.links.resume}
            variant="secondary"
            external
            className="min-h-[38px] px-4 py-1.5"
          >
            {profile.resumeLabel}
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-line bg-surface text-ink transition-colors hover:border-ink/30 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </>
            ) : (
              <>
                <line x1="3" y1="5.5" x2="17" y2="5.5" />
                <line x1="3" y1="10" x2="17" y2="10" />
                <line x1="3" y1="14.5" x2="17" y2="14.5" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-surface px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {profile.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="block rounded-[8px] px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-bg hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-line pt-3">
            <Button
              href={profile.links.resume}
              variant="secondary"
              external
              onClick={closeMenu}
              className="w-full"
            >
              {profile.resumeLabel}
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}
