import { SectionHeading } from '../SectionHeading'
import { reasons, whyIntro } from '../../shared/copy'

export function Why() {
  return (
    <section id="why" className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
        <div>
          <SectionHeading eyebrow="The change we need" title="Our Why" />
          <p className="mt-6 text-xl leading-relaxed text-ink sm:text-2xl">
            {whyIntro}
          </p>
          <p className="mt-4 rounded-md border border-dashed border-ink/40 p-4 text-lg text-ink/80">
            [Statistic to come. The organisers supply a figure and its source.]
          </p>
        </div>
        <ul className="space-y-5">
          {reasons.map(({ title, text }) => (
            <li key={title} className="rounded-lg bg-white p-6 text-ink shadow-sm">
              <h3 className="font-serif text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-lg leading-snug">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
