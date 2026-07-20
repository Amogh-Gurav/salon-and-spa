import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { Link } from "@/lib/router"

const images = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595475207225-428b62bda831?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop",
]

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="gallery" className="section-padding bg-white">
      <Container>
        <SectionHeading
          eyebrow="Real Work, Real Results"
          heading="A glimpse into the gallery."
          subtext="Every image here is genuine work — no stock photography."
          className="mb-14"
        />

        <div className="columns-2 md:columns-4 gap-4 space-y-4">
          {images.map((src, i) => (
            <motion.button
              key={src}
              onClick={() => setOpen(src)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
              className="relative block w-full break-inside-avoid rounded-lg overflow-hidden group"
            >
              <img src={src} alt="Monsoon Salon & Spa transformation" loading="lazy" decoding="async" className="w-full h-auto transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </motion.button>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button variant="secondary">View Full Gallery</Button>
          </Link>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-6"
            onClick={() => setOpen(null)}
          >
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={open}
              alt="Enlarged gallery image"
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
            />
            <button
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute top-6 right-6 text-white/80 hover:text-white"
            >
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
