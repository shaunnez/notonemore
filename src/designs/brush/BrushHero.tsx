import { ArrowRight, CalendarDays, Shirt } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { SectionLink } from '../../components/SectionLink'
import { links } from '../../links'
import { useSite } from '../../site'
import { heroText } from '../shared/copy'
import { Mountains, Spark } from './Sketch'

export function BrushHero() {
  const { region } = useSite()
  return (
    <section className="relative overflow-hidden">
      <Mountains className="pointer-events-none absolute top-6 right-0 hidden w-[34rem] text-forest/40 md:block" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-20 pb-16 lg:grid-cols-[1fr_auto] lg:items-end lg:pt-28 lg:pb-20">
        <div className="relative max-w-3xl">
          <Spark className="absolute -top-6 -left-6 h-8 w-8 text-clay" />
          <p className="text-sm font-semibold tracking-[0.2em] text-forest uppercase">{region.heroEyebrow}</p>
          <h1 className="mt-3 text-5xl leading-[1.05] font-bold text-forest-deep sm:text-6xl lg:text-7xl">
            Community. Connection. Protection.
          </h1>
          <p className="-mt-1 ml-6 -rotate-2 font-script text-6xl text-clay sm:ml-40 sm:text-7xl">Change.</p>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">{heroText}</p>
          <div className="mt-8 flex flex-wrap gap-4 text-lg font-semibold">
            <SectionLink
              hash="march"
              className="flex items-center gap-2 rounded-full bg-clay px-7 py-3 text-parchment hover:bg-clay-dark"
            >
              Join the March <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </SectionLink>
            <ExternalLink
              href={links.petition}
              className="rounded-full border-2 border-forest px-7 py-3 text-forest hover:bg-forest hover:text-parchment"
            >
              Sign the Petition
            </ExternalLink>
          </div>
        </div>

        <div className="w-full max-w-sm rotate-1 rounded-[1.5rem_2.5rem_1.5rem_2.25rem] border-2 border-forest/25 bg-white/60 p-6 text-forest-deep shadow-sm">
          <div className="flex items-center gap-4">
            <CalendarDays className="h-10 w-10 shrink-0 text-clay" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-xl leading-tight font-bold">
              {region.name} March
              <br />
              {region.marchDate}
            </p>
          </div>
          <div className="my-4 border-t-2 border-dashed border-forest/25" />
          <div className="flex items-center gap-4">
            <Shirt className="h-10 w-10 shrink-0 text-clay" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-xl leading-tight font-bold">Wear a white T-shirt</p>
          </div>
        </div>
      </div>
    </section>
  )
}
