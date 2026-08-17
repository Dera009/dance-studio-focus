import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { Button } from '../ui/Button'
import { studioInfo } from '../../data/content'

export function Contact() {
  return (
    <section id="contact" className="bg-surface px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="08">Visit / Contact</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 max-w-lg font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-[0.95]">
              Let&apos;s get you in the room.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/75 sm:text-lg">
              The fastest way to book a trial or ask about a class is
              WhatsApp — message us and we&apos;ll get you sorted with a
              style, time and instructor.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button
              href={studioInfo.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              Chat on WhatsApp
            </Button>
            <Button
              href={studioInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              @dancestudiofocus
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="border border-line bg-ink p-8">
            <dl className="space-y-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-focus-400">
                  Location
                </dt>
                <dd className="mt-2 text-lg text-bone">Almaty, Kazakhstan</dd>
                <dd className="mt-1 text-sm text-bone-dim">
                  Exact studio address available on request — demo placeholder
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-focus-400">
                  WhatsApp
                </dt>
                <dd className="mt-2 text-lg text-bone">
                  {studioInfo.whatsappDisplay}
                </dd>
                <dd className="mt-1 text-sm text-bone-dim">Demo number — placeholder</dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-focus-400">
                  Instagram
                </dt>
                <dd className="mt-2 text-lg text-bone">
                  {studioInfo.instagramHandle}
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
