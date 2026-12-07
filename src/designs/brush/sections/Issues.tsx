import { reasons, wants, whyIntro } from '../../shared/copy'
import { BrushHeading } from '../BrushHeading'

export function Issues() {
  return (
    <section id="issues" className="bg-forest text-parchment">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="[&_h2]:text-parchment">
          <BrushHeading title="The Issues" script="What must change" />
        </div>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed">{whyIntro}</p>

        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold">Why we act</h3>
            <ul className="mt-5 space-y-5">
              {reasons.map(({ title, text }) => (
                <li key={title} className="rounded-2xl bg-forest-deep p-6">
                  <h4 className="text-xl font-bold">{title}</h4>
                  <p className="mt-2 text-lg leading-snug text-parchment/85">{text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-2xl border-2 border-dashed border-parchment/40 p-4 text-lg text-parchment/80">
              [Statistic to come. The organisers supply a figure and its source.]
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">What we ask for</h3>
            <ol className="mt-5 space-y-5">
              {wants.map(({ title, text }, i) => (
                <li key={title} className="flex gap-4">
                  <span className="font-script text-5xl leading-none text-clay">{i + 1}</span>
                  <div>
                    <h4 className="text-xl font-bold">{title}</h4>
                    <p className="mt-1 text-lg leading-snug text-parchment/85">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
