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
// "auckland" is served at /design-1/auckland, /design-2/auckland and /design-3/auckland.
export const regions: Record<string, Region> = {}
