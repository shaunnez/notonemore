import { ExternalLink } from '../../components/ExternalLink'
import { donateIntro, donateOptions } from '../shared/copy'
import { BrushHeading } from './BrushHeading'

export function BrushDonate() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 lg:pt-28">
      <BrushHeading title="Donate" script="Support the movement" />
      <p className="mt-6 max-w-2xl text-xl leading-relaxed">{donateIntro}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {donateOptions.map(({ title, text, button, href }) => (
          <div key={title} className="flex flex-col rounded-2xl border-2 border-forest/15 bg-white/50 p-8">
            <h2 className="inline-block self-start border-b-2 border-clay/50 pb-1 text-3xl font-bold text-forest-deep">
              {title}
            </h2>
            <p className="mt-3 grow text-lg leading-snug">{text}</p>
            <ExternalLink
              href={href}
              className="mt-6 rounded-full bg-clay px-6 py-3 text-center text-lg font-semibold text-parchment hover:bg-clay-dark"
            >
              {button}
            </ExternalLink>
          </div>
        ))}
      </div>

      <p className="mt-8 rounded-2xl border-2 border-dashed border-forest/30 p-4 text-lg">
        [The organisers confirm how donations are used, and the legal status of #NotOneMore.]
      </p>
    </section>
  )
}
