import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { Link, useNavigate } from "@/lib/router"
import { cn } from "@/lib/utils"

const links = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24)
        ticking = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll, move focus into the dialog, and support Escape-to-close
  // while the mobile menu is open.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 h-20 flex items-center transition-all duration-300",
          scrolled
            ? "bg-background/75 backdrop-blur-xl border-b border-border shadow-sm"
            : "bg-transparent"
        )}
      >
        <Container className="flex items-center justify-between w-full">
          <Link to="/" className="font-serif text-2xl tracking-tight text-primary-text">
            Monsoon
            <span className="text-accent">.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className="relative text-base text-primary-text/80 hover:text-accent transition-colors duration-150 group"
              >
                {l.label}
                <span className="absolute left-0 -bottom-1 h-px w-0 bg-accent transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              to="/contact#contact-form"
              className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-200 bg-accent text-[#FBF7F2] rounded-md px-6 py-3 hover:bg-accent-dark hover:shadow-md active:scale-[0.98]"
            >
              Book Now
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="md:hidden p-2 -mr-2 text-primary-text"
          >
            <Menu size={24} />
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col"
          >
            <div className="flex items-center justify-between h-20 px-5">
              <span className="font-serif text-2xl">Monsoon.</span>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-2"
              >
                <X size={24} />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col gap-2 px-5 mt-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <Link
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-[28px] font-serif py-3 border-b border-border text-primary-text"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="px-5 mt-8">
              <Button
                className="w-full"
                size="lg"
                onClick={() => {
                  setOpen(false)
                  navigate("/contact#contact-form")
                }}
              >
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
