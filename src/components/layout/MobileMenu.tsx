import { motion } from 'framer-motion'
import { Logo } from '../Logo'
import { Button } from '../ui/Button'
import { navLinks, studioInfo } from '../../data/content'

type MobileMenuProps = {
  onClose: () => void
}

export function MobileMenu({ onClose }: MobileMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex flex-col bg-ink lg:hidden"
    >
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-3">
          <Logo className="h-11 w-11" />
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-bone">
            Focus
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="relative flex h-10 w-10 items-center justify-center"
        >
          <span className="absolute h-px w-6 rotate-45 bg-bone" />
          <span className="absolute h-px w-6 -rotate-45 bg-bone" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center px-8">
        <ul className="flex flex-col gap-1">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-line py-4"
            >
              <a
                href={link.href}
                onClick={onClose}
                className="font-display text-4xl font-extrabold uppercase tracking-tight text-bone"
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 * navLinks.length, duration: 0.4 }}
          className="mt-8 flex flex-col gap-4"
        >
          <Button href="#contact" onClick={onClose} className="w-full">
            Book a Trial
          </Button>
          <Button
            href={studioInfo.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            className="w-full"
          >
            WhatsApp Us
          </Button>
        </motion.div>
      </nav>

      <div className="px-8 pb-8 text-xs uppercase tracking-[0.2em] text-bone-dim">
        Dance Studio Focus — {studioInfo.city}
      </div>
    </motion.div>
  )
}
