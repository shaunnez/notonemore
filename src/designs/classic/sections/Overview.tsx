import { ArrowRight, CircleCheck, Scale } from 'lucide-react'
import { ExternalLink } from '../../../components/ExternalLink'
import { Fern } from '../../../components/Fern'
import { links } from '../../../links'
import { story, wants, whys } from '../../shared/copy'

/** The three cards under the kaupapa: how it started, "Our 7 Whys" and "Our Wants / Our Demands". */
export function Overview() {
  return (
    <div className="bg-white">
      <div className="mx-auto grid max-w-[90rem] gap-6 px-6 py-10 lg:grid-cols-[1.15fr_1.1fr_1.3fr]">
        <section id="our-story" className="flex flex-col overflow-hidden rounded-xl bg-cream text-ink sm:flex-row lg:flex-col xl:flex-row">
          <img
            src="/images/pohutukawa.jpg"
            alt="Red pōhutukawa flowers against a blue sky"
            className="h-44 w-full object-cover sm:h-auto sm:w-2/5 lg:h-44 lg:w-full xl:h-auto xl:w-[38%]"
          />
          <div className="flex flex-1 flex-col items-start p-6 xl:p-5">
            <h2 className="font-serif text-[1.7rem] leading-tight font-semibold italic xl:text-2xl">{story.title}</h2>
            <p className="mt-3 mb-5 text-lg leading-snug">{story.text}</p>
            <ExternalLink
              href={links.herStory}
              className="mt-auto inline-flex items-center gap-2 rounded-md border border-ink/60 px-4 py-2 text-lg hover:bg-white"
            >
              {story.button} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ExternalLink>
          </div>
        </section>

        <section id="why" className="relative overflow-hidden rounded-xl bg-ink p-6 text-white">
          <Fern className="pointer-events-none absolute -right-8 -bottom-10 h-56 w-56 text-white/15" />
          <h2 className="font-serif text-3xl font-semibold italic">Our 7 Whys</h2>
          <ul className="relative mt-4 space-y-2 text-lg leading-snug">
            {whys.map((why) => (
              <li key={why} className="flex gap-2.5">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                {why}
              </li>
            ))}
          </ul>
        </section>

        <section id="wants" className="rounded-xl bg-cream p-6 text-ink">
          <h2 className="flex flex-wrap items-center gap-x-2.5 font-serif text-3xl font-bold">
            <Scale className="h-8 w-8 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            Our Wants <span aria-hidden="true">/</span>
            <span className="font-semibold text-crimson italic">Our Demands</span>
          </h2>
          <ol className="mt-4 space-y-2 text-lg leading-snug">
            {wants.map((want, i) => (
              <li key={want} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-crimson text-sm font-semibold text-white"
                >
                  {i + 1}
                </span>
                {want}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
