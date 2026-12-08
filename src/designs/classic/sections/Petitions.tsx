import { ArrowRight } from 'lucide-react'
import { ExternalLink } from '../../../components/ExternalLink'
import { petitions } from '../../../links'
import { petitionsIntro } from '../../shared/copy'
import { SectionHeading } from '../SectionHeading'

/** Petitions that align with the movement. Each one opens on the Parliament petitions site. */
export function Petitions() {
  return (
    <section id="petitions" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow={petitionsIntro.eyebrow} title={petitionsIntro.title} light />
        <p className="mt-6 max-w-3xl text-xl leading-relaxed sm:text-2xl">{petitionsIntro.text}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {petitions.map(({ title, by, url }) => (
            <li key={url} className="flex flex-col rounded-xl bg-white p-6 text-ink">
              <h3 className="font-serif text-2xl leading-tight font-bold">{title}</h3>
              <p className="mt-1 grow text-lg">By {by}</p>
              <ExternalLink
                href={url}
                className="mt-5 inline-flex items-center gap-2 self-start rounded-md bg-crimson px-5 py-2.5 text-lg text-white hover:bg-crimson-dark"
              >
                Read and sign <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
