import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react"

/**
 * Tiny dependency-free client-side router.
 *
 * This project intentionally does not depend on react-router-dom — it exposes
 * the same small slice of API (BrowserRouter, Link, useLocation, useNavigate)
 * that the rest of the app already uses, backed by the History API.
 */

type RouterLocation = {
  pathname: string
  hash: string
}

function readLocation(): RouterLocation {
  return { pathname: window.location.pathname, hash: window.location.hash }
}

const LocationContext = createContext<RouterLocation>(readLocation())
const NavigateContext = createContext<(to: string) => void>(() => {})

export function BrowserRouter({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<RouterLocation>(readLocation())

  useEffect(() => {
    const onPopState = () => setLocation(readLocation())
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const navigate = useCallback((to: string) => {
    const hashIndex = to.indexOf("#")
    const pathname = hashIndex === -1 ? to : to.slice(0, hashIndex)
    const hash = hashIndex === -1 ? "" : to.slice(hashIndex)
    window.history.pushState({}, "", to)
    setLocation({ pathname: pathname || "/", hash })
  }, [])

  return (
    <NavigateContext.Provider value={navigate}>
      <LocationContext.Provider value={location}>{children}</LocationContext.Provider>
    </NavigateContext.Provider>
  )
}

export function useLocation() {
  return useContext(LocationContext)
}

export function useNavigate() {
  return useContext(NavigateContext)
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string
}

export function Link({ to, onClick, children, ...props }: LinkProps) {
  const navigate = useNavigate()

  return (
    <a
      href={to}
      onClick={(e) => {
        // allow modifier-click / middle-click to behave like a normal link
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
          onClick?.(e)
          return
        }
        e.preventDefault()
        onClick?.(e)
        navigate(to)
      }}
      {...props}
    >
      {children}
    </a>
  )
}
