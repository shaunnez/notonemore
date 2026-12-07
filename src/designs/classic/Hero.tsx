import { ArrowRight, CalendarDays, Shirt } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { SectionLink } from '../../components/SectionLink'
import { links } from '../../links'
import { useSite } from '../../site'
import { heroHeadline, heroTagline } from '../shared/copy'

export function Hero() {
  const { region } = useSite()
  return (
    <section className="relative isolate overflow-hidden text-white">
      <img src="/images/hero-adult-child-beach.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink-deep/90 via-ink-deep/50 to-ink-deep/10" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:py-20">
        <div className="max-w-2xl">
          <p className="text-base tracking-[0.2em] uppercase sm:text-lg">{region.heroEyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.12] font-semibold italic sm:text-5xl">{heroHeadline}</h1>
          <div className="mt-5 h-1.5 w-72 max-w-full rounded bg-crimson" />
          <p className="mt-5 text-2xl leading-snug sm:text-3xl">{heroTagline}</p>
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
              Sign the Petitions
            </ExternalLink>
          </div>
        </div>

        <div className="w-full max-w-sm rounded-xl border border-white/60 bg-white/85 p-6 text-ink shadow-lg backdrop-blur-sm">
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
          <SectionLink
            hash="local-marches"
            className="mt-5 flex items-center justify-center gap-2 rounded-md bg-crimson px-5 py-2.5 text-xl text-white hover:bg-crimson-dark"
          >
            Find Your Local March <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </SectionLink>
        </div>
      </div>
    </section>
  )
}
