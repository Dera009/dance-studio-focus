import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'

export function About() {
  return (
    <section id="about" className="bg-ink px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="02">About Focus</SectionLabel>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold uppercase leading-[0.98]">
              A studio built for people who move.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 max-w-lg space-y-5 text-base leading-relaxed text-bone/80 sm:text-lg">
            <p>
              Dance Studio Focus exists for one reason — to give people in
              Almaty a place to actually learn to dance, not just follow
              along. Whether you&apos;re walking in for the first time or
              chasing a specific style, class is built around real technique,
              real feedback and real progress.
            </p>
            <p>
              It&apos;s loud, it&apos;s sweaty, and it&apos;s the kind of
              room where beginners and regulars train side by side. No
              judgment, no pressure to be perfect — just people getting
              better together, one class at a time.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
            {[
              ['Multiple styles', 'Jazz Funk to K-Pop, under one roof'],
              ['Every level', 'From first class to performance crew'],
              ['Real community', 'Train, perform, grow together'],
            ].map(([title, sub]) => (
              <div key={title} className="max-w-[180px]">
                <p className="font-display text-lg font-extrabold uppercase tracking-tight text-focus-400">
                  {title}
                </p>
                <p className="mt-1 text-sm text-bone-dim">{sub}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src="/images/gallery-twirl-bw.jpg"
              alt="Dancer captured mid-turn at Dance Studio Focus"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden max-w-[200px] border border-line bg-ink/90 p-5 backdrop-blur-sm sm:block">
            <p className="font-display text-2xl font-extrabold uppercase leading-none text-bone">
              Train.
              <br />
              Express.
              <br />
              <span className="text-focus-500">Belong.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
