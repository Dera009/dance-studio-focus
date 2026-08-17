import { motion } from 'framer-motion'
import clsx from 'clsx'
import { galleryImages, studioInfo } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionLabel } from '../ui/SectionLabel'
import { staggerContainer, scaleIn } from '../../lib/motion'

export function Gallery() {
  return (
    <section id="gallery" className="bg-ink px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="06">Gallery</SectionLabel>
            <h2 className="mt-5 max-w-xl font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold uppercase leading-[0.95]">
              The energy, unfiltered.
            </h2>
          </div>
          <a
            href={studioInfo.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bone/80 transition-colors hover:text-focus-400"
          >
            {studioInfo.instagramHandle}
            <span aria-hidden="true">↗</span>
          </a>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 sm:gap-4"
        >
          {galleryImages.map((img) => (
            <motion.div
              key={img.src + img.alt}
              variants={scaleIn}
              className={clsx(
                'group relative overflow-hidden bg-surface',
                img.span === 'tall' && 'row-span-2',
                img.span === 'wide' && 'col-span-2',
              )}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={clsx(
                  'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110',
                  img.mute && 'brightness-75 saturate-[0.55]',
                )}
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
