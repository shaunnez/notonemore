import type { ReactNode } from 'react'
import { QuickExit } from '../../components/QuickExit'
import { Footer } from './Footer'
import { Header } from './Header'

export function ClassicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="font-sans">
      <Header />
      <main>{children}</main>
      <Footer />
      <QuickExit />
    </div>
  )
}
