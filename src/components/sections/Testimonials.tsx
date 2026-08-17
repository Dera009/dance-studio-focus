import { motion } from 'framer-motion'
import { testimonials } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { staggerContainer, fadeUp } from '../../lib/motion'

export function Testimonials() {
  return (
    <section className="bg-surface px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionLabel index="07">What Students Say</SectionLabel>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.figure key={t.name + t.detail} variants={fadeUp} className="flex flex-col bg-surface p-8">
              <span className="font-display text-5xl leading-none text-focus-500/40" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-bone/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="text-sm font-semibold text-bone">{t.name}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-focus-400">
                  {t.detail}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        <p className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-bone-dim">
          Demo content — placeholder testimonials for concept purposes
        </p>
      </div>
    </section>
  )
}
