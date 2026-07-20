import { useMemo, useState } from "react"
import { motion, AnimatePresence, LayoutGroup } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"
import { CTABanner } from "@/components/shared/CTABanner"
import { cn } from "@/lib/utils"

type Category = "All" | "Hair" | "Skin & Spa" | "Bridal" | "Nails & Wax" | "Salon Interior"

const categories: Category[] = ["All", "Hair", "Skin & Spa", "Bridal", "Nails & Wax", "Salon Interior"]

const items: { src: string; alt: string; category: Category }[] = [
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=900&auto=format&fit=crop", alt: "Precision haircut in progress", category: "Hair" },
  { src: "https://images.unsplash.com/photo-1595475207225-428b62bda831?q=80&w=900&auto=format&fit=crop", alt: "Hair colour finishing touches", category: "Hair" },
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=900&auto=format&fit=crop", alt: "Facial treatment room", category: "Skin & Spa" },
  { src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=900&auto=format&fit=crop", alt: "Sterilised tools laid out for a treatment", category: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=900&auto=format&fit=crop", alt: "Bridal hairstyling session", category: "Bridal" },
  { src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=900&auto=format&fit=crop", alt: "Reception seating at the salon", category: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=900&auto=format&fit=crop", alt: "Manicure in progress", category: "Nails & Wax" },
  { src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop", alt: "Bridal makeup close-up", category: "Bridal" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop", alt: "Bridal transformation reveal", category: "Bridal" },
  { src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=900&auto=format&fit=crop", alt: "Spa therapist preparing a treatment", category: "Skin & Spa" },
  { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=900&auto=format&fit=crop", alt: "Salon interior with natural light", category: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop", alt: "Blow-dry and finishing styling", category: "Hair" },
]

export function GalleryPage() {
  const [active, setActive] = useState<Category>("All")
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (active === "All" ? items : items.filter((i) => i.category === active)),
    [active]
  )

  const openAt = (src: string) => {
    const idx = filtered.findIndex((i) => i.src === src)
    setLightboxIndex(idx)
  }

  const showNext = () => setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length))
  const showPrev = () => setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null

  return (
    <>
      <SEO
        title="Gallery"
        description="Browse real hair, skin, bridal, and salon interior photography from Monsoon Salon & Spa in Andheri West, Mumbai."
        path="/gallery"
      />
      <PageHero
        eyebrow="Real Work, Real Results"
        title="The full Monsoon gallery."
        subtext="Genuine work from real appointments — hair, skin, bridal, and the space itself. No stock photography, ever."
        image="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Collage of work from Monsoon Salon & Spa"
        breadcrumbLabel="Gallery"
      />

      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="Browse by Category"
            heading="Explore our work."
            subtext="Filter by service to see exactly the kind of results we deliver."
            className="mb-10"
          />

          {/* Filters */}
          <LayoutGroup>
            <div className="flex flex-wrap gap-3 mb-12" role="tablist" aria-label="Filter gallery by category">
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active === c}
                  onClick={() => setActive(c)}
                  className={cn(
                    "relative px-5 py-2.5 rounded-full text-[14px] font-medium transition-colors duration-200 border",
                    active === c
                      ? "text-[#FBF7F2] border-accent"
                      : "text-secondary-text border-border hover:text-accent hover:border-accent/50"
                  )}
                >
                  {active === c && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      className="absolute inset-0 rounded-full bg-accent -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  {c}
                </button>
              ))}
            </div>
          </LayoutGroup>

          {/* Masonry */}
          <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.button
                  key={item.src}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                  onClick={() => openAt(item.src)}
                  className="relative block w-full break-inside-avoid rounded-lg overflow-hidden group"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy" decoding="async"
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                  <span className="absolute bottom-3 left-3 text-[12px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.category}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </Container>

        {/* Lightbox */}
        <AnimatePresence>
          {current && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-6"
              onClick={() => setLightboxIndex(null)}
            >
              <motion.img
                key={current.src}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                src={current.src}
                alt={current.alt}
                className="max-h-[85vh] max-w-full rounded-lg object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              <button
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation()
                  showPrev()
                }}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation()
                  showNext()
                }}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2"
              >
                <ChevronRight size={28} />
              </button>
              <button
                aria-label="Close"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white"
              >
                <X size={28} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <CTABanner
        eyebrow="Like What You See?"
        heading="Your transformation could be next."
        subtext="Book a consultation and let's talk about the look you're after."
      />
    </>
  )
}
