import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import clsx from 'clsx'
import { schedule } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { Button } from '../ui/Button'

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function Schedule() {
  const days = useMemo(
    () => DAY_ORDER.filter((day) => schedule.some((row) => row.day === day)),
    [],
  )
  const [activeDay, setActiveDay] = useState(days[0])
  const rows = schedule.filter((row) => row.day === activeDay)

  return (
    <section id="schedule" className="bg-ink px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionLabel index="04">Schedule</SectionLabel>
        </Reveal>
        <Reveal delay={0.05} className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-[0.95]">
            This week&apos;s classes.
          </h2>
          <p className="max-w-xs text-sm text-bone-dim">
            Demo schedule — a sample of what a week could look like. Ask us
            for current class times.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={clsx(
                'shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors',
                activeDay === day
                  ? 'border-focus-500 bg-focus-500 text-ink'
                  : 'border-line text-bone/70 hover:border-bone/40 hover:text-bone',
              )}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </Reveal>

        <div className="mt-6 divide-y divide-line border-y border-line">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {rows.map((row) => (
                <div
                  key={`${row.style}-${row.time}`}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg font-extrabold uppercase tracking-tight text-bone sm:text-xl">
                      {row.style}
                    </p>
                    <p className="mt-1 truncate text-sm text-bone-dim">
                      {row.instructor} · {row.level}
                    </p>
                  </div>
                  <p className="shrink-0 font-display text-xl font-extrabold text-focus-400 sm:text-2xl">
                    {row.time}
                  </p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <Button href="#contact" variant="primary">
            Book a Trial
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
