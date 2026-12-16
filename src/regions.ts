import { links } from './links'

/** The details that change between the national page and a region page. */
export type Region = {
  /** Shown in the march card, e.g. "Nationwide" or "Auckland". */
  name: string
  heroEyebrow: string
  marchDate: string
  meetingPoint: string
  facebookUrl: string
}

export const national: Region = {
  name: 'Nationwide',
  heroEyebrow: 'A nationwide march for child safety',
  marchDate: '30 January 2027',
  meetingPoint: 'Local meeting points and times to be confirmed',
  facebookUrl: links.facebook,
}

// To add a region page, add an entry here. The key is the URL:
// "auckland" is served at /auckland.
export const regions: Record<string, Region> = {}

/** A local march. The link opens the Facebook event for that march. */
export type LocalMarch = { city: string; eventUrl: string }

// To add a local march, add a city and the link of its Facebook event here.
// Keep the list in rough order from north to south.
// An empty eventUrl shows the city with a "Link coming soon" state.
export const localMarches: LocalMarch[] = [
  { city: 'Bay of Islands Te Tai Tokerau', eventUrl: 'https://www.facebook.com/share/1K7opiunJa/?mibextid=wwXIfr' },
  { city: 'Whangārei', eventUrl: 'https://www.facebook.com/share/1JcQpCu8TU/' },
  { city: 'Auckland', eventUrl: 'https://www.facebook.com/share/1A1HupwAQx/?mibextid=wwXIfr' },
  { city: 'Tauranga', eventUrl: 'https://facebook.com/events/s/not-1-more-tauranga-walk/2115809415761734/' },
  { city: 'Hamilton', eventUrl: 'https://www.facebook.com/share/1ECNmiRThs/' },
  { city: 'Ōpōtiki', eventUrl: 'https://facebook.com/events/s/not-1-more-opotiki-a-nationwid/1649312703882010/' },
  { city: 'Rotorua', eventUrl: 'https://www.facebook.com/share/191zK4Vck2/' },
  { city: 'Taranaki', eventUrl: 'https://www.facebook.com/share/1MyjbJvgVw/' },
  { city: 'Hawke’s Bay', eventUrl: 'https://www.facebook.com/share/1CXwzaivpA/' },
  { city: 'Palmerston North', eventUrl: 'https://www.facebook.com/share/1EoJA9n94H/' },
  { city: 'Foxton', eventUrl: 'https://www.facebook.com/share/18iupMev6q/' },
  { city: 'Wellington', eventUrl: 'https://www.facebook.com/share/1ELVXz2gM7/' },
  { city: 'Nelson', eventUrl: 'https://www.facebook.com/share/19Mb3GPEyy/' },
  { city: 'Christchurch', eventUrl: 'https://www.facebook.com/share/19a7W5cgYy/?mibextid=wwXIfr' },
  { city: 'Ashburton', eventUrl: 'https://www.facebook.com/share/1EZY3U7jm6/' },
  { city: 'Timaru', eventUrl: 'https://www.facebook.com/share/1A9fz7pFNv/' },
  { city: 'Dunedin', eventUrl: 'https://www.facebook.com/share/1EFBGnbMH7/' },
]
