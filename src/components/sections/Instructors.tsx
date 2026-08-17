import { motion } from 'framer-motion'
import { instructors } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { staggerContainer, fadeUp } from '../../lib/motion'

export function Instructors() {
  return (
    <section id="instructors" className="bg-surface px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionLabel index="03">Instructors</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-[0.95]">
            Taught by people who live it.
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5"
        >
          {instructors.map((person) => (
            <motion.div
              key={person.name}
              variants={fadeUp}
              className="group relative aspect-[3/4] w-[72vw] shrink-0 snap-start overflow-hidden bg-ink sm:w-auto sm:shrink"
            >
              <img
                src={person.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-display text-xl font-extrabold uppercase leading-none text-bone sm:text-2xl">
                  {person.name}
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-focus-400">
                  {person.style}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
