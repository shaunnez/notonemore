import { CalendarDays, MapPin, Shirt, Users } from 'lucide-react'
import { ExternalLink } from '../../../components/ExternalLink'
import { useSite } from '../../../site'
import { SectionHeading } from '../SectionHeading'
import { marchIntro, onTheDay } from '../../shared/copy'

export function March() {
  const { region } = useSite()
  const details = [
    { icon: CalendarDays, label: 'Date', value: region.marchDate },
    { icon: MapPin, label: 'Where', value: region.meetingPoint },
    { icon: Shirt, label: 'Wear', value: 'A white T-shirt' },
    { icon: Users, label: 'Who', value: 'All ages. Peaceful and safe for whānau.' },
  ]

  return (
    <section id="march" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow={`${region.name} · ${region.marchDate}`} title="The March" />

        <div id="march-details" className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="font-serif text-3xl font-bold text-ink">March Details</h3>
            <p className="mt-3 text-xl leading-relaxed text-ink">
              {marchIntro}
            </p>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 text-ink">
                  <Icon className="h-8 w-8 shrink-0 text-crimson" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="text-sm tracking-[0.15em] uppercase">{label}</dt>
                    <dd className="text-lg leading-snug font-semibold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
          <img
            src="/images/golden-hills.jpg"
            alt="Golden hills beside a calm bay"
            className="h-72 w-full rounded-xl object-cover lg:h-96"
          />
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div id="local-marches" className="rounded-xl bg-cream p-8 text-ink">
            <h3 className="font-serif text-3xl font-bold">Local Marches</h3>
            <p className="mt-3 text-lg leading-relaxed">
              Each town and city has its own march. We add each meeting point and start time here when the local
              organisers confirm it. Follow our Facebook page for updates.
            </p>
            <ExternalLink
              href={region.facebookUrl}
              className="mt-5 inline-block rounded-md bg-ink px-5 py-2.5 text-lg text-white hover:bg-ink-deep"
            >
              Follow on Facebook
            </ExternalLink>
          </div>

          <div id="on-the-day" className="rounded-xl bg-cream p-8 text-ink">
            <h3 className="font-serif text-3xl font-bold">On the Day</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-6 text-lg leading-snug">
              {onTheDay.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
