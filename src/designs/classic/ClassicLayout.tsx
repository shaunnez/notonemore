import type { ReactNode } from 'react'
import { PreviewBar } from '../../components/PreviewBar'
import { QuickExit } from '../../components/QuickExit'
import { Footer } from './Footer'
import { Header } from './Header'

/** Design 1 is "landscape". Design 3 is "fern": it adds the fern logo and the photo band. */
export type ClassicVariant = 'landscape' | 'fern'

type Props = { variant: ClassicVariant; children: ReactNode }

export function ClassicLayout({ variant, children }: Props) {
  return (
    <div className="font-sans">
      <PreviewBar design={variant === 'landscape' ? 1 : 3} />
      <Header showFern={variant === 'fern'} />
      <main>{children}</main>
      <Footer />
      <QuickExit />
    </div>
  )
}
