import { motion } from 'framer-motion'
import { danceStyles } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { staggerContainer, fadeUp } from '../../lib/motion'

export function DanceStyles() {
  return (
    <section id="styles" className="bg-ink px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionLabel index="01">Classes</SectionLabel>
        </Reveal>
        <Reveal delay={0.05} className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-[0.95]">
            Every style, one focus.
          </h2>
          <p className="max-w-sm text-sm text-bone-dim sm:text-base">
            From foundation grooves to performance-ready choreo — pick a
            style, or try a few until one sticks.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {danceStyles.map((style) => (
            <motion.a
              key={style.slug}
              href="#schedule"
              variants={fadeUp}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-surface"
            >
              <img
                src={style.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />

              <span className="relative z-10 mx-5 mt-5 self-start rounded-full border border-bone/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-bone/80">
                {style.level}
              </span>

              <div className="relative z-10 p-5 sm:p-6">
                <h3 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-bone sm:text-4xl">
                  {style.name}
                </h3>
                <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-bone/80 opacity-0 transition-all duration-500 ease-out group-hover:max-h-24 group-hover:opacity-100">
                  {style.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-focus-400">
                  View schedule
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
