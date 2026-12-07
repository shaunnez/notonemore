import type { ReactNode } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import { ScrollToHash } from './components/ScrollToHash'
import { ClassicHome } from './designs/classic/ClassicHome'
import { ClassicLayout } from './designs/classic/ClassicLayout'
import { EditLogin } from './edit/EditLogin'
import { EditMode } from './edit/EditMode'
import { NotFound } from './pages/NotFound'
import { national, regions } from './regions'
import { SiteContext } from './site'

/** Finds the region from the URL and gives the page its path. */
function SiteShell({ children }: { children: ReactNode }) {
  const { region: slug } = useParams()
  const region = slug ? regions[slug] : national
  if (!region) return <NotFound />
  return <SiteContext value={{ home: slug ? `/${slug}` : '/', region }}>{children}</SiteContext>
}

const home = (
  <SiteShell>
    <ClassicLayout>
      <ClassicHome />
    </ClassicLayout>
  </SiteShell>
)

export function App() {
  return (
    <>
      <ScrollToHash />
      {/* Edit mode is temporary. Remove it, src/edit/ and the /edit route when the site goes live. */}
      <EditMode />
      <Routes>
        <Route path="/" element={home} />
        {/* Links from the time when three designs were on review. */}
        {['/design-1', '/design-2', '/design-3'].map((path) => (
          <Route key={path} path={path} element={<Navigate to="/" replace />} />
        ))}
        <Route path="/edit" element={<EditLogin />} />
        <Route path="/:region" element={home} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
