type Props = { eyebrow: string; title: string; light?: boolean }

/** The small label, large title and red bar at the top of each section. */
export function SectionHeading({ eyebrow, title, light = false }: Props) {
  return (
    <div className={light ? 'text-white' : 'text-ink'}>
      <p className="text-base tracking-[0.2em] uppercase">{eyebrow}</p>
      <h2 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">{title}</h2>
      <div className="mt-4 h-1.5 w-24 rounded bg-crimson" />
    </div>
  )
}
