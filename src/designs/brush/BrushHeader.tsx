import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { SectionLink } from '../../components/SectionLink'
import { useSite } from '../../site'
import { nav } from './nav'


export function BrushHeader() {
  const { home, donate } = useSite()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 bg-forest text-parchment">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <Link to={home} className="flex items-center gap-6" onClick={closeMenu}>
          <span className="-rotate-2 font-marker text-3xl sm:text-4xl">#NOTONEMORE</span>
          <span className="hidden text-xs leading-relaxed tracking-[0.18em] uppercase sm:block">
            A child safety movement
            <br />
            for a safer Aotearoa
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-base font-semibold lg:flex">
          {nav.map((item) => (
            <SectionLink key={item.hash} hash={item.hash} className="hover:underline">
              {item.label}
            </SectionLink>
          ))}
          <Link to={donate} className="rounded-full bg-clay px-5 py-2 hover:bg-clay-dark">
            Donate Now
          </Link>
        </nav>

        <button
          type="button"
          className="lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="px-6 pb-4 text-lg font-semibold lg:hidden">
          {nav.map((item) => (
            <SectionLink key={item.hash} hash={item.hash} className="block py-2.5" onClick={closeMenu}>
              {item.label}
            </SectionLink>
          ))}
          <Link to={donate} className="mt-3 block rounded-full bg-clay px-5 py-2.5 text-center" onClick={closeMenu}>
            Donate Now
          </Link>
        </nav>
      )}

      {/* The rough brush edge under the header. */}
      <svg
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-full left-0 -mt-px h-5 w-full text-forest"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0 0H1440V8C1380 15 1340 4 1290 10S1200 19 1150 9S1050 3 990 13S900 21 840 10S740 4 690 14S590 20 520 9S420 5 360 15S250 19 190 8S80 6 0 15Z" />
      </svg>
    </header>
  )
}
