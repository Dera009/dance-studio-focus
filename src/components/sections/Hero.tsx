import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '../ui/Button'
import { studioInfo } from '../../data/content'
import { staggerContainer } from '../../lib/motion'
import { lazy, Suspense } from 'react'

const HeroField = lazy(() =>
  import('../three/HeroField').then((m) => ({ default: m.HeroField })),
)

const headlineLines = [
  { text: 'FIND YOUR', tone: 'text-bone' },
  { text: 'MOVEMENT.', tone: 'text-focus-500' },
]

function AnimatedLine({ text, tone, delay }: { text: string; tone: string; delay: number }) {
  const words = text.split(' ')
  return (
    <span className="block overflow-hidden py-1">
      <motion.span
        className={`block ${tone}`}
        variants={staggerContainer(0.08, delay)}
        initial="hidden"
        animate="show"
      >
        {words.map((word, i) => (
          <span key={word + i} className="mr-[0.25em] inline-block overflow-hidden align-top">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '110%' },
                show: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-ink"
    >
      <div className="absolute inset-0">
        <img
          src="/images/hero-breakdance.jpg"
          alt="Dancer mid-move under stage lights at Dance Studio Focus"
          className="h-full w-full object-cover object-[50%_20%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-transparent" />
      </div>

      {!reduce && (
        <Suspense fallback={null}>
          <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70">
            <HeroField />
          </div>
        </Suspense>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-14 pt-40 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-bone/70"
        >
          <span className="h-px w-8 bg-focus-500" />
          Dance Studio Focus — {studioInfo.city.split(',')[0]}
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,11vw,8.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
          {headlineLines.map((line, i) => (
            <AnimatedLine key={line.text} text={line.text} tone={line.tone} delay={0.25 + i * 0.12} />
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-8 flex flex-col gap-8 border-t border-bone/15 pt-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-md text-base text-bone/75 sm:text-lg">
            Jazz Funk, Hip-Hop, High Heels, Girly and more — train with a crew
            that treats every style like a craft, not a workout.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button href="#contact" variant="primary">
              Book a Trial
            </Button>
            <Button href="#styles" variant="secondary">
              Explore Classes
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
