import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scroll to top on route change (instantly, even though the page uses smooth scrolling),
// or to the element named by the URL hash when there is one.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}
