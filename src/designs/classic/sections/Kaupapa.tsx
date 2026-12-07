import { FlagOff, Handshake, Leaf, ShieldCheck, Users } from 'lucide-react'
import { noFlags, pillars } from '../../shared/copy'

// One icon for each pillar, in the order of pillars.
const icons = [Users, Handshake, ShieldCheck, Leaf]

/** "Our Kaupapa": the four pillars and the "No Flags" statement, under the hero. */
export function Kaupapa() {
  return (
    <section id="kaupapa" className="bg-cream text-ink">
      <h2 className="sr-only">Our Kaupapa</h2>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 xl:grid-cols-[auto_1fr] xl:items-center">
        <div className="grid grid-cols-2 gap-y-6 md:grid-cols-[repeat(4,auto)] md:divide-x md:divide-ink/15">
          {pillars.map(({ title, text }, i) => {
            const Icon = icons[i]
            return (
              <div key={title} className="px-3 text-center md:px-5 xl:px-6">
                <Icon className="mx-auto h-10 w-10" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-1 font-serif text-2xl font-bold">{title}</h3>
                <p className="leading-snug md:whitespace-nowrap">{text}</p>
              </div>
            )
          })}
        </div>

        <div id="no-flags" className="flex gap-4 xl:border-l xl:border-ink/20 xl:pl-8">
          <FlagOff className="h-12 w-12 shrink-0 text-crimson" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3 className="font-serif text-3xl leading-none font-bold tracking-wide text-crimson uppercase">
              {noFlags.title}
            </h3>
            <p className="mt-2 text-lg leading-snug">{noFlags.text}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
