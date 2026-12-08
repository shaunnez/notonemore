import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { voicesBlurb, voicesCta } from '../../shared/copy'
import { voiceActions } from '../../shared/getInvolved'
import { InvolveModals } from '../../shared/InvolveModals'
import { modalFor, type InvolveModal } from '../../shared/modalTypes'
import { modalTheme } from '../modalTheme'

/** "Different voices. One purpose.": the groups of people that the movement invites. */
export function Voices() {
  const [modal, setModal] = useState<InvolveModal | null>(null)
  return (
    <section id="voices" className="bg-white">
      <div className="mx-auto grid max-w-[90rem] gap-5 px-6 py-10 xl:grid-cols-[auto_1fr_auto]">
        <h2 className="flex items-center rounded-xl bg-ink px-6 py-6 font-serif text-3xl leading-tight font-semibold text-white italic">
          <span>
            Different voices.
            <br />
            One purpose.
          </span>
        </h2>

        <ul className="grid grid-cols-3 items-start gap-3 lg:grid-cols-6 xl:self-center">
          {voiceActions.map(({ title, icon: Icon, action }) => (
            <li key={title}>
              <button
                type="button"
                onClick={() => setModal(modalFor(action, title))}
                className="group w-full cursor-pointer text-center text-ink"
              >
                <span className="flex aspect-4/5 w-full items-center justify-center rounded-md bg-cream text-crimson group-hover:bg-crimson group-hover:text-white">
                  <Icon className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="mt-1.5 block text-base leading-tight font-semibold">{title}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center justify-center rounded-xl bg-cream p-5 text-center text-ink xl:max-w-56">
          <h3 className="font-serif text-xl leading-tight font-semibold text-crimson italic">{voicesCta.title}</h3>
          <p className="mt-2 text-lg leading-snug">{voicesCta.text}</p>
          <button
            type="button"
            onClick={() => setModal({ kind: 'contact', topic: voicesCta.button })}
            className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-md bg-crimson px-4 py-2 text-lg leading-tight text-white hover:bg-crimson-dark"
          >
            {voicesCta.button} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <p className="rounded-xl bg-cream p-6 text-xl leading-relaxed text-ink xl:col-span-3">{voicesBlurb}</p>
      </div>
      <InvolveModals open={modal} theme={modalTheme} onClose={() => setModal(null)} />
    </section>
  )
}
