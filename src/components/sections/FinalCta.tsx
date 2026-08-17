import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { studioInfo } from '../../data/content'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink px-5 py-28 sm:px-8 sm:py-36 lg:px-10">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 opacity-40"
        style={{
          background:
            'radial-gradient(circle, var(--color-focus-600) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-focus-400">
            Dance Studio Focus — {studioInfo.city}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] font-extrabold uppercase leading-[0.92]">
            Ready to
            <br />
            <span className="text-focus-500">move?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="#contact" variant="primary" className="w-full sm:w-auto">
            Book a Trial
          </Button>
          <Button
            href={studioInfo.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Message on WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
