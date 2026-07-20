import { useEffect } from "react"
import { useLocation } from "@/lib/router"

/**
 * On every route change: if the URL has a hash (e.g. "/#gallery"), smooth-scroll
 * to that element once it's mounted. Otherwise, scroll to the top of the new page.
 * Lets Navbar/Footer links like "/#contact" work correctly from any page, not just Home.
 */
export function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // wait a tick for the target page's content to mount
      const id = hash.replace("#", "")
      const attemptScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
          return true
        }
        return false
      }
      if (!attemptScroll()) {
        const timeout = setTimeout(attemptScroll, 80)
        return () => clearTimeout(timeout)
      }
      return
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior })
  }, [pathname, hash])

  return null
}
