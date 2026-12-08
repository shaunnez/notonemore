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
export const localMarches: LocalMarch[] = [
  { city: 'Hawke’s Bay', eventUrl: 'https://www.facebook.com/share/p/19K8BqcgFU/' },
  { city: 'Auckland', eventUrl: 'https://www.facebook.com/share/p/1F1i8mUti8/' },
  { city: 'Rotorua', eventUrl: 'https://www.facebook.com/share/191zK4Vck2/' },
  { city: 'Timaru', eventUrl: 'https://www.facebook.com/share/1A9fz7pFNv/' },
  { city: 'Nelson', eventUrl: 'https://www.facebook.com/share/19Mb3GPEyy/' },
  { city: 'Ashburton', eventUrl: 'https://www.facebook.com/share/1EZY3U7jm6/' },
  { city: 'Taranaki', eventUrl: 'https://www.facebook.com/share/1MyjbJvgVw/' },
  { city: 'Whangārei', eventUrl: 'https://www.facebook.com/share/1JcQpCu8TU/' },
  { city: 'Wellington', eventUrl: 'https://www.facebook.com/share/1ELVXz2gM7/' },
  { city: 'Hamilton', eventUrl: 'https://www.facebook.com/share/1ECNmiRThs/' },
]
