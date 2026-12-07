import type { ClassicVariant } from './ClassicLayout'
import { Hero } from './Hero'
import { QuickLinks } from './QuickLinks'
import { GetInvolved } from './sections/GetInvolved'
import { Kaupapa } from './sections/Kaupapa'
import { March } from './sections/March'
import { Resources } from './sections/Resources'
import { Wants } from './sections/Wants'
import { Why } from './sections/Why'

const heroImages: Record<ClassicVariant, string> = {
  landscape: '/images/hero-cabbage-trees.jpg',
  fern: '/images/hero-dunes-sunset.jpg',
}

/** The scrolling home page for designs 1 and 3. The section order matches the menu order. */
export function ClassicHome({ variant }: { variant: ClassicVariant }) {
  return (
    <>
      <Hero image={heroImages[variant]} />
      <QuickLinks />
      <Kaupapa withBand={variant === 'fern'} />
      <Why />
      <Wants />
      <March />
      <Resources />
      <GetInvolved />
    </>
  )
}
