import { ExternalLink } from '../../components/ExternalLink'
import { Koru } from '../../components/Koru'
import { SectionLink } from '../../components/SectionLink'
import { useSite } from '../../site'
import { nav } from './nav'

export function Footer() {
  const { region } = useSite()
  return (
    <footer className="bg-ink-deep text-white">
      {/* The koru is above the copyright line, because the "Quick exit" button covers the bottom right corner. */}
      <div className="relative overflow-hidden">
        <Koru className="pointer-events-none absolute right-0 bottom-0 hidden h-24 text-[#a9cdc9] opacity-70 md:block" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-bold tracking-wide">NOT 1 MORE</p>
            <p className="mt-1 text-xs tracking-[0.34em]">AOTEAROA NEW ZEALAND</p>
            <p className="mt-4 max-w-xs text-lg leading-snug text-white/80">
              A united, peaceful, nationwide movement for the safety of every child.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-lg">
            {nav.map((item) => (
              <SectionLink key={item.label} hash={item.hash} className="hover:underline">
                {item.label}
              </SectionLink>
            ))}
            <ExternalLink href={region.facebookUrl} className="hover:underline">
              Facebook
            </ExternalLink>
          </nav>
          <div className="text-lg leading-snug">
            <p className="font-semibold">Need help now?</p>
            <p className="mt-1 text-white/80">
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
      </div>
      <p className="border-t border-white/15 px-6 py-4 text-center text-base text-white/70">
        © 2026 Not 1 More Aotearoa New Zealand
      </p>
    </footer>
  )
}
