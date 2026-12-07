import { createContext, useContext } from 'react'
import type { Region } from './regions'

/** The paths and region of the page that is on screen. */
export type Site = {
  /** Path of the scrolling home page, e.g. "/design-1" or "/design-1/auckland". */
  home: string
  /** Path of the donate page. */
  donate: string
  region: Region
}

export const SiteContext = createContext<Site | null>(null)

export function useSite(): Site {
  const site = useContext(SiteContext)
  if (!site) throw new Error('useSite needs a <SiteContext> parent. Render the component inside SiteShell.')
  return site
}
