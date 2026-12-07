import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { voices, voicesCta } from '../../shared/copy'
import { InvolveModals } from '../../shared/InvolveModals'
import type { InvolveModal } from '../../shared/modalTypes'
import { modalTheme } from '../modalTheme'

/** "Different voices. One purpose.": the groups of people that the movement invites. */
export function Voices() {
  const [modal, setModal] = useState<InvolveModal | null>(null)
  return (
    <section id="voices" className="bg-white">
      <div className="mx-auto grid max-w-[90rem] gap-5 px-6 pb-10 xl:grid-cols-[auto_1fr_auto]">
        <h2 className="flex items-center rounded-xl bg-ink px-6 py-6 font-serif text-3xl leading-tight font-semibold text-white italic">
          <span>
            Different voices.
            <br />
            One purpose.
          </span>
        </h2>

        <ul className="grid grid-cols-3 items-start gap-3 sm:grid-cols-5 lg:grid-cols-9 xl:self-center">
          {voices.map(({ label, image }) => (
            <li key={label} className="text-center text-ink">
              <img src={image} alt="" className="aspect-4/5 w-full rounded-md object-cover" />
              <span className="mt-1.5 block text-base leading-tight font-semibold">{label}</span>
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
      </div>
      <InvolveModals open={modal} theme={modalTheme} onClose={() => setModal(null)} />
    </section>
  )
}
