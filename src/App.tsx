import { lazy, Suspense, type ReactNode } from "react"
import { BrowserRouter, useLocation } from "@/lib/router"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FloatingCTA } from "@/components/layout/FloatingCTA"
import { ScrollToHash } from "@/components/shared/ScrollToHash"
import { Home } from "@/pages/Home"

// Home is the highest-traffic entry point, so it's bundled eagerly with the
// app shell. Every other route is code-split into its own chunk and loaded
// on demand, which keeps the initial JS payload small.
const AboutPage = lazy(() => import("@/pages/About").then((m) => ({ default: m.AboutPage })))
const ServicesPage = lazy(() => import("@/pages/Services").then((m) => ({ default: m.ServicesPage })))
const BridalPage = lazy(() => import("@/pages/Bridal").then((m) => ({ default: m.BridalPage })))
const GalleryPage = lazy(() => import("@/pages/Gallery").then((m) => ({ default: m.GalleryPage })))
const TestimonialsPage = lazy(() =>
  import("@/pages/Testimonials").then((m) => ({ default: m.TestimonialsPage }))
)
const ContactPage = lazy(() => import("@/pages/Contact").then((m) => ({ default: m.ContactPage })))
const FAQPage = lazy(() => import("@/pages/FAQ").then((m) => ({ default: m.FAQPage })))
const PrivacyPolicyPage = lazy(() =>
  import("@/pages/PrivacyPolicy").then((m) => ({ default: m.PrivacyPolicyPage }))
)
const NotFoundPage = lazy(() => import("@/pages/NotFound").then((m) => ({ default: m.NotFoundPage })))

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page…</span>
      <div className="w-8 h-8 rounded-full border-2 border-border border-t-accent animate-spin" />
    </div>
  )
}

function PageRouter() {
  const { pathname } = useLocation()

  let page: ReactNode
  switch (pathname) {
    case "/":
      return <Home />
    case "/about":
      page = <AboutPage />
      break
    case "/services":
      page = <ServicesPage />
      break
    case "/bridal":
      page = <BridalPage />
      break
    case "/gallery":
      page = <GalleryPage />
      break
    case "/testimonials":
      page = <TestimonialsPage />
      break
    case "/contact":
      page = <ContactPage />
      break
    case "/faq":
      page = <FAQPage />
      break
    case "/privacy-policy":
      page = <PrivacyPolicyPage />
      break
    default:
      page = <NotFoundPage />
  }

  return <Suspense fallback={<RouteFallback />}>{page}</Suspense>
}

function AppShell() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-background">
      <ScrollToHash />
      <Navbar />
      <main key={pathname}>
        <PageRouter />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
