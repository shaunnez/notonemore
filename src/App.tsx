import type { ReactNode } from 'react'
import { Route, Routes, useParams } from 'react-router-dom'
import { ScrollToHash } from './components/ScrollToHash'
import { BrushDonate } from './designs/brush/BrushDonate'
import { BrushHome } from './designs/brush/BrushHome'
import { BrushLayout } from './designs/brush/BrushLayout'
import { ClassicDonate } from './designs/classic/ClassicDonate'
import { ClassicHome } from './designs/classic/ClassicHome'
import { ClassicLayout } from './designs/classic/ClassicLayout'
import { Chooser } from './pages/Chooser'
import { NotFound } from './pages/NotFound'
import { national, regions } from './regions'
import { SiteContext } from './site'

type Design = {
  base: string
  layout: (page: ReactNode) => ReactNode
  home: ReactNode
  donate: ReactNode
}

const designs: Design[] = [
  {
    base: '/design-1',
    layout: (page) => <ClassicLayout variant="landscape">{page}</ClassicLayout>,
    home: <ClassicHome variant="landscape" />,
    donate: <ClassicDonate />,
  },
  {
    base: '/design-2',
    layout: (page) => <BrushLayout>{page}</BrushLayout>,
    home: <BrushHome />,
    donate: <BrushDonate />,
  },
  {
    base: '/design-3',
    layout: (page) => <ClassicLayout variant="fern">{page}</ClassicLayout>,
    home: <ClassicHome variant="fern" />,
    donate: <ClassicDonate />,
  },
]

/** Finds the region from the URL and gives the page its paths. */
function SiteShell({ base, children }: { base: string; children: ReactNode }) {
  const { region: slug } = useParams()
  const region = slug ? regions[slug] : national
  if (!region) return <NotFound />
  const home = slug ? `${base}/${slug}` : base
  return <SiteContext value={{ home, donate: `${base}/donate`, region }}>{children}</SiteContext>
}

export function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Chooser />} />
        {designs.map(({ base, layout, home, donate }) => (
          <Route key={base} path={base}>
            <Route index element={<SiteShell base={base}>{layout(home)}</SiteShell>} />
            <Route path="donate" element={<SiteShell base={base}>{layout(donate)}</SiteShell>} />
            <Route path=":region" element={<SiteShell base={base}>{layout(home)}</SiteShell>} />
          </Route>
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
