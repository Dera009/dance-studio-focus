import clsx from 'clsx'

type SectionLabelProps = {
  index?: string
  children: string
  className?: string
  light?: boolean
}

export function SectionLabel({ index, children, className, light }: SectionLabelProps) {
  return (
    <div
      className={clsx(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em]',
        light ? 'text-ink/60' : 'text-bone-dim',
        className,
      )}
    >
      <span className="h-px w-8 bg-focus-500" aria-hidden="true" />
      {index && <span className="text-focus-500">{index}</span>}
      {children}
    </div>
  )
}
