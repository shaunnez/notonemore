import { Koru } from '../../components/Koru'

export function Footer() {
  return (
    <footer className="bg-ink-deep text-white">
      {/* The koru is above the copyright line, because the "Quick exit" button covers the bottom right corner. */}
      <div className="relative overflow-hidden">
        <Koru className="pointer-events-none absolute right-0 bottom-0 hidden h-24 text-[#a9c4dc] opacity-70 md:block" />
        <p className="relative px-6 py-8 text-center text-base text-white/70">© 2026 Not One More NZ</p>
      </div>
    </footer>
  )
}
