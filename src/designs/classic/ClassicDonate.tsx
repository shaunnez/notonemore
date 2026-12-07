import { ExternalLink } from '../../components/ExternalLink'
import { donateIntro, donateOptions } from '../shared/copy'
import { SectionHeading } from './SectionHeading'

export function ClassicDonate() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <SectionHeading eyebrow="Support the movement" title="Donate" />
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink sm:text-2xl">{donateIntro}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {donateOptions.map(({ title, text, button, href }) => (
            <div key={title} className="flex flex-col rounded-xl border-t-4 border-crimson bg-white p-8 text-ink shadow-sm">
              <h2 className="font-serif text-3xl font-bold">{title}</h2>
              <p className="mt-2 grow text-lg leading-snug">{text}</p>
              <ExternalLink
                href={href}
                className="mt-6 rounded-md bg-crimson px-6 py-3 text-center text-xl text-white hover:bg-crimson-dark"
              >
                {button}
              </ExternalLink>
            </div>
          ))}
        </div>

        <p className="mt-8 rounded-md border border-dashed border-ink/40 p-4 text-lg text-ink/80">
          [The organisers confirm how donations are used, and the legal status of Not 1 More.]
        </p>
      </div>
    </section>
  )
}
