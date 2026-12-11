import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router's declarative router has no scroll restoration, and a client
// side navigation suppresses the browser's own fragment scroll. The home page
// pillars link to /impact#cost, so the target card has to be scrolled to by
// hand, otherwise the link drops the visitor at the top of the page.
export default function HashScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      return
    }
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) {
      target.scrollIntoView()
    }
  }, [pathname, hash])

  return null
}
