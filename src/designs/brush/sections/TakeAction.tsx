import { useState } from 'react'
import { ArrowRight, CalendarDays, MapPin, Shirt } from 'lucide-react'
import { ExternalLink } from '../../../components/ExternalLink'
import { Fern } from '../../../components/Fern'
import { links } from '../../../links'
import { useSite } from '../../../site'
import { marchIntro, onTheDay } from '../../shared/copy'
import { CardLink } from '../../shared/CardLink'
import { foundingSupporter, involveCards } from '../../shared/getInvolved'
import { InvolveModals } from '../../shared/InvolveModals'
import type { InvolveModal, ModalTheme } from '../../shared/modalTypes'
import { BrushHeading } from '../BrushHeading'
import { Spark } from '../Sketch'

const modalTheme: ModalTheme = {
  panel: 'rounded-2xl bg-parchment text-forest-deep',
  heading: '',
  button: 'rounded-full bg-clay font-semibold text-parchment hover:bg-clay-dark',
  field: 'rounded-xl border-2 border-forest/20 bg-white/70',
}

export function TakeAction() {
  const { region } = useSite()
  const [modal, setModal] = useState<InvolveModal | null>(null)
  return (
    <section id="take-action" className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
        <BrushHeading title="Support the Movement" script="Get Involved" />
        <p className="max-w-md border-forest/30 text-xl leading-relaxed lg:border-l-2 lg:pl-10">
          There are many ways to stand with us and help prevent #NotOneMore child from being harmed in Aotearoa.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {involveCards.map((card) => (
          <CardLink
            key={card.title}
            card={card}
            onOpen={setModal}
            className="group flex flex-col rounded-2xl border-2 border-forest/15 bg-white/50 p-5 hover:border-clay"
          >
            <div className="flex items-center gap-3">
              <span className="relative shrink-0">
                <card.icon className="h-12 w-12 text-forest-deep" strokeWidth={1.25} aria-hidden="true" />
                <Spark className="absolute -top-3 -right-3 h-5 w-5 -scale-x-100 text-clay" />
              </span>
              <h3
                className={`text-2xl leading-tight font-bold text-forest-deep ${
                  card.action === 'donate'
                    ? '-rotate-1 rounded-[0.5rem_1.1rem_0.6rem_1.2rem] bg-clay/40 px-3 py-1.5'
                    : 'border-b-2 border-clay/50 pb-1'
                }`}
              >
                {card.title}
              </h3>
            </div>
            <p className="mt-4 grow text-lg leading-snug">{card.text}</p>
            <ArrowRight
              className="mt-3 h-8 w-8 self-end rounded-full border-2 border-clay p-1 text-clay group-hover:bg-clay group-hover:text-parchment"
              aria-hidden="true"
            />
          </CardLink>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-5 rounded-[2rem_1rem_2.5rem_1rem] bg-sage px-8 py-7 lg:flex-row lg:items-center lg:gap-8">
        <Fern className="hidden h-20 w-20 shrink-0 text-forest lg:block" />
        <h3 className="shrink-0 text-3xl leading-tight font-bold text-forest-deep lg:max-w-64">
          {foundingSupporter.title}
        </h3>
        <p className="grow border-forest/30 text-lg leading-snug lg:border-l-2 lg:pl-8">{foundingSupporter.text}</p>
        <button
          type="button"
          onClick={() => setModal({ kind: 'contact', topic: foundingSupporter.title })}
          className="flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-clay px-6 py-3 text-lg font-semibold text-parchment hover:bg-clay-dark lg:self-center"
        >
          Find Out More <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <InvolveModals open={modal} theme={modalTheme} onClose={() => setModal(null)} />

      <div id="march" className="mt-14 grid gap-8 rounded-2xl border-2 border-forest/15 bg-white/50 p-8 lg:grid-cols-2">
        <div>
          <h3 className="text-3xl font-bold text-forest-deep">Join the March</h3>
          <p className="mt-3 text-lg leading-relaxed">{marchIntro}</p>
          <ul className="mt-5 space-y-3 text-lg font-semibold text-forest-deep">
            <li className="flex items-center gap-3">
              <CalendarDays className="h-7 w-7 shrink-0 text-clay" strokeWidth={1.5} aria-hidden="true" />
              {region.name} March, {region.marchDate}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-7 w-7 shrink-0 text-clay" strokeWidth={1.5} aria-hidden="true" />
              {region.meetingPoint}
            </li>
            <li className="flex items-center gap-3">
              <Shirt className="h-7 w-7 shrink-0 text-clay" strokeWidth={1.5} aria-hidden="true" />
              Wear a white T-shirt
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-2xl font-bold text-forest-deep">On the day</h4>
          <ul className="mt-3 list-disc space-y-1.5 pl-6 text-lg leading-snug">
            {onTheDay.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 text-lg font-semibold">
            <ExternalLink
              href={region.facebookUrl}
              className="rounded-full bg-forest px-6 py-2.5 text-parchment hover:bg-forest-deep"
            >
              Follow on Facebook
            </ExternalLink>
            <ExternalLink
              href={links.petition}
              className="rounded-full border-2 border-forest px-6 py-2.5 text-forest hover:bg-forest hover:text-parchment"
            >
              Sign the Petition
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}
