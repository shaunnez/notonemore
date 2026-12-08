import { ArrowRight, MapPin } from 'lucide-react'
import { ExternalLink } from '../../../components/ExternalLink'
import { localMarches } from '../../../regions'
import { useSite } from '../../../site'
import { SectionHeading } from '../SectionHeading'
import { marchIntro, onTheDay } from '../../shared/copy'

/** "The March": one chip for each local march, then what to do on the day. */
export function March() {
  const { region } = useSite()

  return (
    <div id="march">
      <section id="local-marches" className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-14 gap-y-10 px-6 py-16 lg:py-24">
          <div className="flex max-w-xl flex-col items-start gap-5 lg:flex-1 lg:basis-96">
            <SectionHeading eyebrow={`${region.name} · ${region.marchDate}`} title="Find Your Local March" light />
            <p className="text-xl leading-relaxed sm:text-2xl">{marchIntro}</p>
            <ExternalLink
              href={region.facebookUrl}
              className="inline-flex items-center gap-2 rounded-md bg-crimson px-5 py-2.5 text-xl text-white hover:bg-crimson-dark"
            >
              RSVP on Facebook <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ExternalLink>
          </div>

          {localMarches.length > 0 ? (
            <ul className="flex min-w-0 flex-wrap gap-3.5 lg:flex-[999_1_36rem]">
              {localMarches.map(({ city, eventUrl }) => (
                <li key={city}>
                  <ExternalLink
                    href={eventUrl}
                    className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-white px-5 text-xl font-semibold text-ink hover:bg-cream"
                  >
                    <MapPin className="h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
                    {city}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xl leading-relaxed lg:flex-[999_1_36rem]">
              We add each local march here when the organisers confirm it. Follow our Facebook page for updates.
            </p>
          )}
        </div>
      </section>

      <section id="on-the-day" className="bg-cream text-ink">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <h3 className="font-serif text-3xl font-bold">On the Day</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-6 text-lg leading-snug">
            {onTheDay.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
