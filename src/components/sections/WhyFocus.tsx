import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { staggerContainer, fadeUp } from '../../lib/motion'

const reasons = [
  {
    n: '01',
    title: 'Multiple styles',
    body: 'Jazz Funk, Hip-Hop, High Heels, Girly and more, taught under one roof so you can explore before you commit.',
  },
  {
    n: '02',
    title: 'Instructors who train, too',
    body: 'Every class is led by dancers actively choreographing and performing — not just teaching from memory.',
  },
  {
    n: '03',
    title: 'Beginner-friendly, always',
    body: 'No experience required. Classes are built to bring first-timers up to speed without slowing down the room.',
  },
  {
    n: '04',
    title: 'An energetic community',
    body: 'A room full of people who show up for each other — on the floor, at showcases, and everywhere in between.',
  },
]

export function WhyFocus() {
  return (
    <section className="bg-surface px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <SectionLabel index="05">Why Focus</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-[0.95]">
            Reasons people stay.
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid grid-cols-1 border-t border-line sm:grid-cols-2"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.n}
              variants={fadeUp}
              className="group border-b border-line px-1 py-10 transition-colors sm:px-8 sm:odd:border-r"
            >
              <span className="font-display text-sm font-extrabold text-focus-500">
                {reason.n}
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-bone sm:text-3xl">
                {reason.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-bone-dim sm:text-base">
                {reason.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
