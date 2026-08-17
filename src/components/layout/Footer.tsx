import { Logo } from '../Logo'
import { navLinks, studioInfo } from '../../data/content'

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink px-5 pb-8 pt-16 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo className="h-14 w-14" />
            <div>
              <p className="font-display text-lg font-extrabold uppercase tracking-tight text-bone">
                Dance Studio Focus
              </p>
              <p className="text-sm text-bone-dim">{studioInfo.city}</p>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:flex sm:flex-wrap sm:gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-bone/70 hover:text-focus-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-5">
            <a
              href={studioInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-bone/70 hover:text-focus-400"
            >
              Instagram
            </a>
            <a
              href={studioInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-bone/70 hover:text-focus-400"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-bone-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dance Studio Focus.</p>
          <p className="max-w-lg">
            Independent concept design, not an official Dance Studio Focus
            website. Built as a portfolio proposal — content and imagery are
            placeholders pending real studio assets.
          </p>
        </div>
      </div>
    </footer>
  )
}
