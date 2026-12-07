import { Phone } from 'lucide-react'
import { helplines, telHref } from '../../shared/helplines'
import { SectionHeading } from '../SectionHeading'

export function Resources() {
  return (
    <section id="resources" className="bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow="Support, information and safe pathways" title="Resources" />

        <div id="get-help" className="mt-10">
          <h3 className="font-serif text-3xl font-bold text-ink">Get Help Now</h3>
          <p className="mt-3 rounded-lg bg-crimson px-6 py-4 text-xl text-white">
            If you or a child are in immediate danger, call{' '}
            <a href="tel:111" className="font-semibold underline">
              111
            </a>{' '}
            and ask for the Police.
          </p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helplines.map(({ name, who, phone, text }) => (
              <li key={name} className="rounded-lg bg-white p-6 text-ink shadow-sm">
                <h4 className="font-serif text-2xl font-bold">{name}</h4>
                <p className="mt-1 text-lg leading-snug">{who}</p>
                <a href={telHref(phone)} className="mt-3 flex items-center gap-2 text-2xl font-semibold text-crimson">
                  <Phone className="h-5 w-5" aria-hidden="true" /> {phone}
                </a>
                {text && <p className="mt-1 text-lg">Or text {text}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div id="report-concern" className="mt-14 rounded-xl bg-ink p-8 text-white lg:p-10">
          <h3 className="font-serif text-3xl font-bold">Report a Concern</h3>
          <p className="mt-3 text-xl">If you are worried about a child, do these steps.</p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg leading-snug">
            <li>
              If the child is in immediate danger, call{' '}
              <a href="tel:111" className="font-semibold underline">
                111
              </a>
              .
            </li>
            <li>
              If the danger is not immediate, call Oranga Tamariki on{' '}
              <a href="tel:0508326459" className="font-semibold underline">
                0508 326 459
              </a>
              . The line is open 24 hours a day.
            </li>
            <li>Tell them what you saw or heard. You do not need to be sure.</li>
          </ol>
        </div>
      </div>
    </section>
  )
}
