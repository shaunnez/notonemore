import { BrushHero } from './BrushHero'
import { About } from './sections/About'
import { Issues } from './sections/Issues'
import { Mission } from './sections/Mission'
import { Stories } from './sections/Stories'
import { TakeAction } from './sections/TakeAction'

/** The scrolling home page for design 2. The section order matches the menu order. */
export function BrushHome() {
  return (
    <>
      <BrushHero />
      <Mission />
      <Issues />
      <TakeAction />
      <Stories />
      <About />
    </>
  )
}
