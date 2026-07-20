import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { Link } from "@/lib/router"
import { SEO } from "@/components/shared/SEO"

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export function NotFoundPage() {
  return (
    <section className="min-h-[85vh] flex items-center pt-20 bg-background">
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to Monsoon Salon & Spa's homepage or explore our services."
        path="/404"
        noindex
      />
      <Container>
        <div className="max-w-xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5"
          >
            404
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-serif text-[36px] md:text-[48px] leading-[1.1] text-primary-text mb-5"
          >
            This page took an unscheduled break.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-[17px] leading-[1.6] text-secondary-text mb-10"
          >
            The page you're looking for doesn't exist or may have moved. Let's get you back to
            somewhere relaxing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <Link to="/">
              <Button size="lg">Back to Home</Button>
            </Link>
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
              <Button size="lg" variant="secondary">
                <MessageCircle size={18} /> Chat With Us
              </Button>
            </a>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            aria-label="Popular pages"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px]"
          >
            {links.map((l) => (
              <Link key={l.href} to={l.href} className="text-secondary-text hover:text-accent transition-colors">
                {l.label}
              </Link>
            ))}
          </motion.nav>
        </div>
      </Container>
    </section>
  )
}
