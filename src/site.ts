import { createContext, useContext } from 'react'
import type { Region } from './regions'

/** The path and region of the page that is on screen. */
export type Site = {
  /** Path of the scrolling home page: "/" or a region page, e.g. "/auckland". */
  home: string
  region: Region
}

export const SiteContext = createContext<Site | null>(null)

export function useSite(): Site {
  const site = useContext(SiteContext)
  if (!site) throw new Error('useSite needs a <SiteContext> parent. Render the component inside SiteShell.')
  return site
}
