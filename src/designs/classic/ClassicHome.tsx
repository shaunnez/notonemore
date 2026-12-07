import { Hero } from './Hero'
import { QuickBar } from './QuickBar'
import { GetInvolved } from './sections/GetInvolved'
import { Kaupapa } from './sections/Kaupapa'
import { March } from './sections/March'
import { Overview } from './sections/Overview'
import { Resources } from './sections/Resources'
import { Voices } from './sections/Voices'

/** The scrolling home page. The top part (hero to quick links) follows the client mockup. */
export function ClassicHome() {
  return (
    <>
      <Hero />
      <Kaupapa />
      <Overview />
      <Voices />
      <QuickBar />
      <March />
      <GetInvolved />
      <Resources />
    </>
  )
}
