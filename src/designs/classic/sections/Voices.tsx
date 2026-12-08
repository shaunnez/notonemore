import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { voicesBlurb, voicesCta } from '../../shared/copy'
import { voiceActions } from '../../shared/getInvolved'
import { InvolveModals } from '../../shared/InvolveModals'
import { modalFor, type InvolveModal } from '../../shared/modalTypes'
import { modalTheme } from '../modalTheme'

/** "Different voices. One purpose.": one panel with the ways to help and the main button. */
export function Voices() {
  const [modal, setModal] = useState<InvolveModal | null>(null)
  return (
    <section id="voices" className="bg-white">
      <div className="mx-auto max-w-[90rem] px-6 py-10">
        <div className="grid gap-8 rounded-2xl bg-cream p-6 text-ink lg:grid-cols-[minmax(0,26rem)_1fr] lg:p-8">
          <div className="lg:border-r lg:border-ink/20 lg:pr-8">
            <h2 className="font-serif text-3xl leading-tight font-semibold italic xl:text-4xl">
              Different voices.
              <br />
              One purpose.
            </h2>
            <p className="mt-3 text-xl leading-snug font-semibold">{voicesCta.text}</p>
            <p className="mt-2 text-lg leading-snug">{voicesBlurb}</p>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-4">
            <ul className="grid grid-cols-3 gap-3 lg:grid-cols-6">
              {voiceActions.map(({ title, icon: Icon, action }) => (
                <li key={title}>
                  <button
                    type="button"
                    onClick={() => setModal(modalFor(action, title))}
                    className="flex h-full min-h-28 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl bg-white px-2 py-4 text-center text-base leading-tight font-semibold shadow-sm hover:bg-crimson hover:text-white"
                  >
                    <Icon className="h-9 w-9 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    {title}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setModal({ kind: 'contact', topic: voicesCta.button })}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-2xl font-semibold text-white hover:bg-ink-deep"
            >
              {voicesCta.button} <ArrowRight className="h-6 w-6 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <InvolveModals open={modal} theme={modalTheme} onClose={() => setModal(null)} />
    </section>
  )
}
