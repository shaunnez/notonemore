import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Heart, Menu, X } from 'lucide-react'
import { Fern } from '../../components/Fern'
import { SectionLink } from '../../components/SectionLink'
import { useSite } from '../../site'
import { nav } from './nav'


export function Header({ showFern }: { showFern: boolean }) {
  const { home, donate } = useSite()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-ink text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
        <Link to={home} className="flex items-center gap-3" onClick={closeMenu}>
          {showFern && <Fern className="h-12 w-12 shrink-0" />}
          <span>
            <span className="block font-serif text-3xl leading-none font-bold tracking-wide sm:text-4xl">NOT 1 MORE</span>
            <span className="mt-1.5 block text-[0.7rem] tracking-[0.34em] sm:text-xs">AOTEAROA NEW ZEALAND</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-lg xl:flex">
          {nav.map((item) => (
            <div key={item.hash} className="group relative">
              <SectionLink hash={item.hash} className="flex items-center gap-1 py-2 hover:underline">
                {item.label}
                {item.children && <ChevronDown className="h-4 w-4" aria-hidden="true" />}
              </SectionLink>
              {item.children && (
                <div className="invisible absolute top-full left-0 min-w-48 rounded-md bg-white py-2 text-ink shadow-lg group-focus-within:visible group-hover:visible">
                  {item.children.map((child) => (
                    <SectionLink key={child.hash} hash={child.hash} className="block px-4 py-2 hover:bg-cream">
                      {child.label}
                    </SectionLink>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            to={donate}
            className="flex items-center gap-2 rounded-md border border-white/60 bg-crimson px-4 py-2 hover:bg-crimson-dark"
          >
            Donate <Heart className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className="xl:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="border-t border-white/20 px-6 pb-5 text-lg xl:hidden">
          {nav.map((item) => (
            <div key={item.hash}>
              <SectionLink hash={item.hash} className="block py-2.5" onClick={closeMenu}>
                {item.label}
              </SectionLink>
              {item.children?.map((child) => (
                <SectionLink key={child.hash} hash={child.hash} className="block py-2 pl-5 text-white/80" onClick={closeMenu}>
                  {child.label}
                </SectionLink>
              ))}
            </div>
          ))}
          <Link
            to={donate}
            className="mt-3 flex items-center justify-center gap-2 rounded-md border border-white/60 bg-crimson px-4 py-2.5"
            onClick={closeMenu}
          >
            Donate <Heart className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  )
}
