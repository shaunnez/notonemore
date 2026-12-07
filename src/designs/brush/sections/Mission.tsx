import { kaupapaIntro, pillars } from '../../shared/copy'
import { BrushHeading } from '../BrushHeading'

export function Mission() {
  return (
    <section id="mission" className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
        <BrushHeading title="Our Mission" script="Not one more" />
        <p className="max-w-2xl border-forest/30 text-xl leading-relaxed lg:border-l-2 lg:pl-10">{kaupapaIntro}</p>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map(({ title, text }) => (
          <div key={title} className="rounded-2xl border-2 border-forest/15 bg-white/50 p-6">
            <h3 className="inline-block border-b-2 border-clay/50 pb-1 text-2xl font-bold text-forest-deep">{title}</h3>
            <p className="mt-3 text-lg leading-snug">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
