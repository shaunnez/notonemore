import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** After each navigation, scroll to the element named in the URL hash, or to the top. */
export function ScrollToHash() {
  const location = useLocation()
  useEffect(() => {
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [location])
  return null
}
