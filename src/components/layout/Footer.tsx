import { Camera, Share2, MapPin, Phone, Clock } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Link } from "@/lib/router"

const exploreLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
]

export function Footer() {
  return (
    <footer className="bg-dark-surface text-dark-text pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          <div>
            <p className="font-serif text-2xl mb-3">
              Monsoon<span className="text-accent">.</span>
            </p>
            <p className="text-dark-text/70 text-[15px] leading-relaxed">
              Effortless luxury, every visit — premium hair, skin &amp; bridal beauty in Andheri West, Mumbai.
            </p>
            <div className="flex gap-4 mt-5">
              <a href="#" aria-label="Instagram" className="text-dark-text/70 hover:text-accent transition-colors">
                <Camera size={20} />
              </a>
              <a href="#" aria-label="Facebook" className="text-dark-text/70 hover:text-accent transition-colors">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-dark-text/50 mb-4">Explore</p>
            <ul className="space-y-3 text-[15px]">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="text-dark-text/80 hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-dark-text/50 mb-4">Hours</p>
            <ul className="space-y-3 text-[15px] text-dark-text/80">
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-accent shrink-0" /> Mon–Sat: 10 AM – 8 PM
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="text-accent shrink-0" /> Sunday: 11 AM – 6 PM
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-dark-text/50 mb-4">Visit</p>
            <ul className="space-y-3 text-[15px] text-dark-text/80">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" /> Andheri West, Mumbai
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent shrink-0" /> +91 98765 43210
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-dark-text/50">
          <p>© {new Date().getFullYear()} Monsoon Salon &amp; Spa. All rights reserved.</p>
          <Link to="/privacy-policy" className="hover:text-accent transition-colors">
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  )
}
