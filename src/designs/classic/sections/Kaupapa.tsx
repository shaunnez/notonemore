import { FlagOff, Handshake, Leaf, ShieldCheck, Users } from 'lucide-react'
import { noFlags, pillarGroups } from '../../shared/copy'

// One icon for each pillar, in the order of pillarGroups.
const icons = [
  [Users, Handshake],
  [ShieldCheck, Leaf],
]

/** "Our Kaupapa": the four pillars and the "No Flags" statement, under the hero. */
export function Kaupapa() {
  return (
    <section id="kaupapa" className="bg-cream text-ink">
      <h2 className="sr-only">Our Kaupapa</h2>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div className="grid gap-6 sm:grid-cols-2 sm:divide-x sm:divide-ink/15">
          {pillarGroups.map((group, g) => (
            <div key={group.audience} className="sm:px-3">
              <p className="text-center text-sm tracking-[0.2em] text-crimson uppercase">{group.audience}</p>
              <div className="mt-2 grid grid-cols-2 divide-x divide-ink/15">
                {group.pillars.map(({ title, text }, p) => {
                  const Icon = icons[g][p]
                  return (
                    <div key={title} className="px-3 text-center">
                      <Icon className="mx-auto h-10 w-10" strokeWidth={1.5} aria-hidden="true" />
                      <h3 className="mt-1 font-serif text-2xl font-bold">{title}</h3>
                      <p className="text-lg leading-snug">{text}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div id="no-flags" className="flex gap-4 lg:border-l lg:border-ink/20 lg:pl-8">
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
