import { ExternalLink } from '../../../components/ExternalLink'
import { links } from '../../../links'
import { SectionHeading } from '../SectionHeading'
import { wants } from '../../shared/copy'

export function Wants() {
  return (
    <section id="wants" className="bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow="The key actions we’re calling for" title="Our Wants" light />
        <ol className="mt-10 grid gap-x-12 gap-y-8 text-white md:grid-cols-2">
          {wants.map(({ title, text }, i) => (
            <li key={title} className="flex gap-5">
              <span className="font-serif text-5xl leading-none font-bold text-white/40">{i + 1}</span>
              <div>
                <h3 className="font-serif text-2xl font-bold">{title}</h3>
                <p className="mt-1 text-lg leading-snug text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <ExternalLink
          href={links.petition}
          className="mt-10 inline-block rounded-md border-2 border-white/80 bg-crimson px-6 py-3 text-xl text-white hover:bg-crimson-dark"
        >
          Sign the Petition
        </ExternalLink>
      </div>
    </section>
  )
}
