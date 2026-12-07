import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from '../../components/ExternalLink'
import { PreviewBar } from '../../components/PreviewBar'
import { QuickExit } from '../../components/QuickExit'
import { SectionLink } from '../../components/SectionLink'
import { useSite } from '../../site'
import { BrushHeader } from './BrushHeader'
import { nav } from './nav'

function BrushFooter() {
  const { donate, region } = useSite()
  return (
    <footer className="bg-forest-deep text-parchment">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="-rotate-2 font-marker text-3xl">#NOTONEMORE</p>
          <p className="mt-4 max-w-xs text-lg leading-snug text-parchment/80">
            A child safety movement for a safer Aotearoa.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-lg">
          {nav.map((item) => (
            <SectionLink key={item.hash} hash={item.hash} className="hover:underline">
              {item.label}
            </SectionLink>
          ))}
          <Link to={donate} className="hover:underline">
            Donate
          </Link>
          <ExternalLink href={region.facebookUrl} className="hover:underline">
            Facebook
          </ExternalLink>
        </nav>
        <div className="text-lg leading-snug">
          <p className="font-bold">Need help now?</p>
          <p className="mt-1 text-parchment/80">
            In an emergency, call{' '}
            <a href="tel:111" className="underline">
              111
            </a>
            . To talk to a counsellor, call or text{' '}
            <a href="tel:1737" className="underline">
              1737
            </a>{' '}
            at any time.
          </p>
        </div>
      </div>
      <p className="border-t border-parchment/15 px-6 py-4 text-center text-base text-parchment/70">
        © 2026 #NotOneMore Aotearoa
      </p>
    </footer>
  )
}

export function BrushLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-parchment font-lora text-forest-deep">
      <PreviewBar design={2} />
      <BrushHeader />
      <main>{children}</main>
      <BrushFooter />
      <QuickExit />
    </div>
  )
}
