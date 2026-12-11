import { ArrowRight } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { SectionLink } from '../../components/SectionLink'
import { links } from '../../links'

/** The photo banner with "Need support?" and "Petitions that align with our movement". */
export function SupportBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-deep text-ink lg:flex lg:min-h-[38rem] lg:items-center">
      <img src="/images/support-banner.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[left_12%]" />
      <div className="mx-auto grid w-full max-w-[90rem] gap-6 px-6 py-14 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:py-20">
        {/* The two panels are in the right column, so that they do not cover the people in the photo. */}
        <div className="flex flex-col gap-6 lg:col-start-2">
          <section aria-labelledby="footer-support" className="rounded-xl bg-white/85 p-6 backdrop-blur-sm">
            <h2 id="footer-support" className="text-3xl font-bold tracking-wide uppercase">
              Need support?
            </h2>
            <p className="mt-3 text-lg leading-snug">
              If you are worried about a child, need support, or want to explore legal options, we have trusted New
              Zealand resources including{' '}
              <ExternalLink href={links.tika} className="font-bold underline">
                Tika
              </ExternalLink>
              . (18+)
            </p>
            <SectionLink
              hash="get-help"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-xl font-semibold text-white hover:bg-ink-deep"
            >
              Get help &amp; support <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </SectionLink>
          </section>

          <section aria-labelledby="footer-petitions" className="rounded-xl bg-white/85 p-6 backdrop-blur-sm">
            <h2 id="footer-petitions" className="text-3xl leading-tight font-bold tracking-wide uppercase">
              Petitions that align with our movement
            </h2>
            <SectionLink
              hash="petitions"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border-2 border-ink px-6 py-3 text-xl font-semibold hover:bg-ink hover:text-white"
            >
              View petitions <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </SectionLink>
          </section>
        </div>
      </div>
    </section>
  )
}
