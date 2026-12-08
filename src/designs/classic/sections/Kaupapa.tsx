import { Cross, FlagOff, Handshake, Landmark, Leaf, ShieldCheck, Users } from 'lucide-react'
import { pillars, principles } from '../../shared/copy'

// One icon for each pillar, in the order of pillars.
const pillarIcons = [Users, Handshake, ShieldCheck, Leaf]
// One icon for each statement, in the order of principles.
const principleIcons = [Landmark, Cross, FlagOff]

/** "Our Kaupapa": the four pillars and the three "no agendas, no flags" statements, under the hero. */
export function Kaupapa() {
  return (
    <section id="kaupapa" className="bg-cream text-ink">
      <h2 className="sr-only">Our Kaupapa</h2>
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/15">
          {pillars.map(({ title, text }, i) => {
            const Icon = pillarIcons[i]
            return (
              <div key={title} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
                <div className="flex items-center gap-3">
                  <Icon className="h-10 w-10 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-bold">{title}</h3>
                </div>
                <p className="mt-2 text-lg leading-snug">{text}</p>
              </div>
            )
          })}
        </div>

        <ul id="no-flags" className="mt-10 grid gap-4 border-t border-ink/20 pt-8 md:grid-cols-3">
          {principles.map(({ title, text }, i) => {
            const Icon = principleIcons[i]
            return (
              <li key={title} className="flex gap-4 rounded-xl bg-white p-5">
                <Icon className="h-10 w-10 shrink-0 text-crimson" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-2xl leading-tight font-bold text-crimson">{title}</h3>
                  <p className="mt-1 text-lg leading-snug">{text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
