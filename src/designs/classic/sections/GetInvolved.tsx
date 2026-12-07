import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Fern } from '../../../components/Fern'
import { CardLink } from '../../shared/CardLink'
import { foundingSupporter, involveCards } from '../../shared/getInvolved'
import { InvolveModals } from '../../shared/InvolveModals'
import type { InvolveModal, ModalTheme } from '../../shared/modalTypes'
import { SectionHeading } from '../SectionHeading'

const modalTheme: ModalTheme = {
  panel: 'rounded-xl bg-white text-ink',
  heading: 'font-serif',
  button: 'rounded-md bg-crimson text-white hover:bg-crimson-dark',
  field: 'rounded-md border border-ink/30 bg-white',
}

export function GetInvolved() {
  const [modal, setModal] = useState<InvolveModal | null>(null)
  return (
    <section id="get-involved" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <SectionHeading eyebrow="Support the movement" title="Get Involved" />
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink sm:text-2xl">
          There are many ways to stand with us and help prevent one more child from being harmed in Aotearoa.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {involveCards.map((card) => (
            <CardLink
              key={card.title}
              card={card}
              onOpen={setModal}
              className="group flex flex-col rounded-lg border border-ink/15 bg-cream p-5 text-ink hover:border-crimson"
            >
              <div className="flex items-center gap-3">
                <card.icon className="h-9 w-9 shrink-0 text-crimson" strokeWidth={1.5} aria-hidden="true" />
                <h3
                  className={`font-serif text-xl leading-tight font-bold ${
                    card.action === 'donate' ? 'rounded-md bg-crimson px-3 py-1.5 text-white' : ''
                  }`}
                >
                  {card.title}
                </h3>
              </div>
              <p className="mt-3 grow text-lg leading-snug">{card.text}</p>
              <ArrowRight
                className="mt-4 h-8 w-8 self-end rounded-full border border-crimson p-1.5 text-crimson group-hover:bg-crimson group-hover:text-white"
                aria-hidden="true"
              />
            </CardLink>
          ))}
        </div>

        <div className="relative mt-10 flex flex-col gap-5 overflow-hidden rounded-xl bg-ink p-8 text-white lg:flex-row lg:items-center lg:gap-10">
          <Fern className="pointer-events-none absolute -bottom-10 -left-6 h-44 w-44 text-white/10" />
          <h3 className="shrink-0 font-serif text-3xl leading-tight font-bold lg:max-w-64">{foundingSupporter.title}</h3>
          <p className="grow text-xl leading-snug">{foundingSupporter.text}</p>
          <button
            type="button"
            onClick={() => setModal({ kind: 'contact', topic: foundingSupporter.title })}
            className="flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-md border-2 border-white/80 bg-crimson px-6 py-3 text-xl hover:bg-crimson-dark lg:self-center"
          >
            Find Out More <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <InvolveModals open={modal} theme={modalTheme} onClose={() => setModal(null)} />
      </div>
    </section>
  )
}
