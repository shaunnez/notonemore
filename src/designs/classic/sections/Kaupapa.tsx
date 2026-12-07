import { Fern } from '../../../components/Fern'
import { SectionHeading } from '../SectionHeading'
import { kaupapaIntro, pillars } from '../../shared/copy'

/** "Our Kaupapa". Design 3 opens the section with the photo band from the mockup. */
export function Kaupapa({ withBand }: { withBand: boolean }) {
  return (
    <section id="kaupapa" className="bg-white">
      {withBand && (
        <div className="grid lg:grid-cols-[2fr_3fr]">
          <img
            src="/images/pohutukawa.jpg"
            alt="Red pōhutukawa flowers against a blue sky"
            className="h-56 w-full object-cover lg:h-full"
          />
          <div className="relative overflow-hidden bg-ink px-6 py-12 text-white sm:px-14">
            <Fern className="pointer-events-none absolute -right-10 -bottom-16 h-80 w-80 text-white/10" />
            <h2 className="font-serif text-4xl leading-tight font-semibold italic sm:text-5xl">
              A People’s Movement
              <br />
              for Safer Childhoods
            </h2>
            <div className="mt-4 h-1 w-64 max-w-full rounded bg-crimson" />
            <p className="mt-5 max-w-xl text-xl leading-snug sm:text-2xl">
              A united, peaceful, nationwide movement. All communities. All whānau. A safer Aotearoa for every child.
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow="Who we are" title="Our Kaupapa" />
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink sm:text-2xl">
          {kaupapaIntro} Our kaupapa has four parts.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, text }) => (
            <div key={title} className="rounded-lg border-t-4 border-crimson bg-cream p-6 text-ink">
              <h3 className="font-serif text-2xl font-bold">{title}.</h3>
              <p className="mt-2 text-lg leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
