import { Hero } from './Hero'
import { QuickBar } from './QuickBar'
import { SupportBanner } from './SupportBanner'
import { GetInvolved } from './sections/GetInvolved'
import { Kaupapa } from './sections/Kaupapa'
import { March } from './sections/March'
import { Message } from './sections/Message'
import { Petitions } from './sections/Petitions'
import { Resources } from './sections/Resources'
import { Story } from './sections/Story'
import { Voices } from './sections/Voices'
import { Wants } from './sections/Wants'

/** The scrolling home page. The top part (hero, kaupapa) follows the client mockup. */
export function ClassicHome() {
  return (
    <>
      <Hero />
      <Kaupapa />
      <Wants />
      <Message />
      <Story />
      <Petitions />
      <Voices />
      <March />
      <GetInvolved />
      <QuickBar />
      <SupportBanner />
      <Resources />
    </>
  )
}
