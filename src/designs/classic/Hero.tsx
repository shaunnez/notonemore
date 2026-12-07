import { ArrowRight, CalendarDays, Shirt } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { SectionLink } from '../../components/SectionLink'
import { links } from '../../links'
import { useSite } from '../../site'
import { heroText } from '../shared/copy'

export function Hero({ image }: { image: string }) {
  const { region } = useSite()
  return (
    <section className="relative isolate overflow-hidden text-white">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink-deep/90 via-ink-deep/55 to-ink-deep/10" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:py-24">
        <div className="max-w-2xl">
          <p className="text-base tracking-[0.2em] uppercase sm:text-lg">{region.heroEyebrow}</p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            Community. Connection. Protection.&nbsp;Change.
          </h1>
          <div className="mt-5 h-1.5 w-72 max-w-full rounded bg-crimson" />
          <p className="mt-5 max-w-lg text-xl leading-snug sm:text-2xl">
            {heroText}
          </p>
          <div className="mt-7 flex flex-wrap gap-4 text-xl">
            <SectionLink
              hash="march"
              className="flex items-center gap-2 rounded-md border-2 border-white/80 bg-crimson px-6 py-3 hover:bg-crimson-dark"
            >
              Join the March <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </SectionLink>
            <ExternalLink
              href={links.petition}
              className="rounded-md border-2 border-white/80 bg-ink-deep/80 px-6 py-3 hover:bg-ink-deep"
            >
              Sign the Petition
            </ExternalLink>
          </div>
        </div>

        <div className="w-full max-w-sm rounded-xl border border-white/60 bg-white/80 p-6 text-ink shadow-lg backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <CalendarDays className="h-11 w-11 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-2xl leading-tight font-semibold tracking-wide uppercase">
              {region.name} March
              <br />
              {region.marchDate}
            </p>
          </div>
          <div className="my-5 h-px bg-ink/30" />
          <div className="flex items-center gap-4">
            <Shirt className="h-11 w-11 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-2xl leading-tight font-semibold tracking-wide uppercase">
              Wear a<br />
              white T-shirt
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
