import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Check,
  ChevronDown,
  X,
  Quote,
  MessageSquare,
  Palette,
  CalendarCheck,
  Gem,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"
import { CTABanner } from "@/components/shared/CTABanner"
import { cn } from "@/lib/utils"

const packages = [
  {
    name: "Essential Bridal",
    price: "₹18,000",
    unit: "wedding day only",
    features: [
      "Pre-wedding skin consultation",
      "Wedding day hair & makeup",
      "Draping assistance",
      "Touch-up kit included",
    ],
    highlighted: false,
  },
  {
    name: "Signature Bridal",
    price: "₹32,000",
    unit: "trial + wedding day",
    features: [
      "Everything in Essential",
      "One full trial session",
      "Sangeet or reception look included",
      "Dedicated personal stylist",
      "On-site touch-ups (2 hrs)",
    ],
    highlighted: true,
  },
  {
    name: "Luxury Bridal",
    price: "Custom",
    unit: "multi-event, consultation-based",
    features: [
      "Everything in Signature",
      "All pre-wedding events covered (mehendi, sangeet, reception)",
      "Two trial sessions",
      "On-site artist for full wedding day",
      "Skin prep programme (starts 4 weeks out)",
    ],
    highlighted: false,
  },
]

const consultationSteps = [
  {
    icon: MessageSquare,
    title: "Discovery Call",
    text: "A relaxed first conversation about your wedding date, outfits, venue lighting, and the look you're picturing.",
  },
  {
    icon: Palette,
    title: "Trial Session",
    text: "A full run-through of hair and makeup, photographed in different lighting so you can see exactly how it will hold up on camera.",
  },
  {
    icon: CalendarCheck,
    title: "Final Confirmation",
    text: "Any adjustments locked in, timings confirmed with your wedding coordinator, and your artist's schedule blocked for the day.",
  },
  {
    icon: Gem,
    title: "Your Wedding Day",
    text: "Your artist arrives on time, unhurried, with everything needed for touch-ups through the day and into the evening.",
  },
]

const timeline = [
  { when: "3 months before", what: "Book your consultation and lock in your package and date." },
  { when: "6–8 weeks before", what: "Trial session for hair and makeup, plus skin prep recommendations begin." },
  { when: "1–2 weeks before", what: "Final look confirmation and any last adjustments based on outfit fittings." },
  { when: "Wedding day", what: "Your artist arrives with time to spare — never rushed, always ready before you are." },
]

const bridalTestimonials = [
  {
    quote:
      "My trial was exactly what I hoped for — they actually listened, adjusted twice without complaint, and the final look on my wedding day was flawless.",
    name: "Anjali Mehta",
    role: "Bridal client, 2025",
  },
  {
    quote:
      "Booked the Luxury package for a 3-event wedding. Having the same artist for mehendi through reception meant zero surprises — every look built on the last.",
    name: "Ritika Chandra",
    role: "Luxury Bridal client",
  },
  {
    quote:
      "The touch-up kit genuinely saved my reception look after hours of dancing. Small detail, but it mattered more than I expected.",
    name: "Neha Kulkarni",
    role: "Signature Bridal client",
  },
]

const gallery = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1595475207225-428b62bda831?q=80&w=900&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=900&auto=format&fit=crop",
]

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend at least 3 months before your wedding date, especially for the Signature and Luxury packages — peak wedding season (Oct–Feb) books out even earlier.",
  },
  {
    q: "Do you travel to venues outside Andheri West?",
    a: "Yes, for Signature and Luxury packages we travel across Mumbai and nearby destination venues. Travel charges are confirmed at consultation based on location.",
  },
  {
    q: "What if I want to change my look after the trial?",
    a: "That's exactly what the trial is for. Adjustments after your trial are included in Signature and Luxury packages at no extra cost.",
  },
  {
    q: "Do you offer packages for the groom or family members?",
    a: "Yes — ask during your consultation. We can put together a coordinated look for groom, parents, and bridal party alongside the bride's package.",
  },
]

export function BridalPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const currentTestimonial = bridalTestimonials[testimonialIndex]

  return (
    <>
      <SEO
        title="Bridal Packages"
        description="Dedicated bridal hair and makeup packages in Andheri West, Mumbai — trials, consultations, and day-of styling for your wedding."
        path="/bridal"
      />
      <PageHero
        eyebrow="The Bridal Journey"
        title="Your wedding day deserves its own chapter."
        subtext="From first consultation to trials to the final touch-up — a dedicated bridal experience, not a rushed add-on."
        image="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Bridal makeup transformation at Monsoon Salon & Spa"
        breadcrumbLabel="Bridal"
      />

      {/* Packages */}
      <section id="packages" className="section-padding bg-background">
        <Container>
          <SectionHeading
            eyebrow="Bridal Packages"
            heading="Three ways to work with us."
            subtext="Every package includes a dedicated stylist and a genuine trial run-through — never a first attempt on your actual wedding day."
            align="center"
            className="mb-14"
          />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={cn(
                  "rounded-lg p-8 border flex flex-col",
                  t.highlighted
                    ? "bg-primary-text text-dark-text border-primary-text shadow-lg md:-translate-y-3"
                    : "bg-white border-border"
                )}
              >
                <p className={cn("eyebrow mb-3", t.highlighted ? "text-[#F0C9B0]" : "")}>{t.name}</p>
                <p className="font-serif text-[34px] mb-1">{t.price}</p>
                <p className={cn("text-[13px] mb-6", t.highlighted ? "text-dark-text/60" : "text-secondary-text")}>
                  {t.unit}
                </p>
                <ul className="space-y-3 mb-8 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[15px]">
                      <Check size={16} className="text-accent shrink-0 mt-0.5" />
                      <span className={t.highlighted ? "text-dark-text/90" : "text-secondary-text"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
                  <Button
                    variant={t.highlighted ? "primary" : "secondary"}
                    className={t.highlighted ? "w-full justify-center" : ""}
                  >
                    {t.highlighted ? "Book Signature" : "Enquire"}
                  </Button>
                </a>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Consultation process */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="The Process"
            heading="From first call to your final look."
            align="center"
            className="mb-14"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationSteps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center mb-5">
                  <s.icon size={20} className="text-accent" strokeWidth={1.5} />
                </div>
                <p className="eyebrow mb-2">Step {i + 1}</p>
                <h3 className="font-serif text-[19px] mb-2 text-primary-text">{s.title}</h3>
                <p className="text-[14px] leading-relaxed text-secondary-text">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Transformation gallery */}
      <section className="section-padding bg-background">
        <Container>
          <SectionHeading
            eyebrow="Real Brides, Real Work"
            heading="A glimpse into the bridal gallery."
            subtext="Every image here is genuine bridal work at Monsoon — no stock photography."
            className="mb-14"
          />
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {gallery.map((src, i) => (
              <motion.button
                key={src}
                onClick={() => setLightbox(src)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="relative block w-full break-inside-avoid rounded-lg overflow-hidden group"
              >
                <img
                  src={src}
                  alt="Monsoon bridal transformation"
                  loading="lazy" decoding="async"
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </motion.button>
            ))}
          </div>
        </Container>

        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] bg-black/90 flex items-center justify-center p-6"
              onClick={() => setLightbox(null)}
            >
              <motion.img
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                src={lightbox}
                alt="Enlarged bridal transformation"
                className="max-h-[85vh] max-w-full rounded-lg object-contain"
              />
              <button
                aria-label="Close"
                onClick={() => setLightbox(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white"
              >
                <X size={28} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Booking timeline */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="Plan Ahead"
            heading="A recommended booking timeline."
            align="center"
            className="mb-16"
          />
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden="true" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.when}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-8"
                >
                  <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-accent border-4 border-white shadow" />
                  <p className="eyebrow mb-1.5">{t.when}</p>
                  <p className="text-[16px] text-secondary-text leading-relaxed">{t.what}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Bridal testimonials */}
      <section className="section-padding bg-background">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <p className="eyebrow mb-8">Bride Voices</p>
            <div className="relative min-h-[220px] flex items-center justify-center" aria-live="polite">
              <Quote className="absolute -top-2 left-1/2 -translate-x-1/2 text-accent/20" size={48} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4 }}
                >
                  <p className="font-serif text-[22px] md:text-[28px] leading-[1.4] text-primary-text mb-6">
                    "{currentTestimonial.quote}"
                  </p>
                  <p className="text-[15px] font-semibold text-primary-text">{currentTestimonial.name}</p>
                  <p className="text-[14px] text-secondary-text">{currentTestimonial.role}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex gap-2 justify-center mt-8">
              {bridalTestimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setTestimonialIndex(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === testimonialIndex ? "w-6 bg-accent" : "w-1.5 bg-border"
                  )}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading eyebrow="Good to Know" heading="Bridal FAQs." align="center" className="mb-12" />
          <div className="max-w-xl mx-auto">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i
              return (
                <div key={f.q} className="border-b border-border">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[16px] md:text-[17px] font-medium text-primary-text">{f.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown size={18} className="text-secondary-text shrink-0" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[15px] leading-relaxed text-secondary-text pr-8">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      <CTABanner
        eyebrow="Let's Talk Dates"
        heading="Book your bridal consultation."
        subtext="Tell us your wedding date and vision — we'll walk you through packages and availability."
        primaryLabel="WhatsApp Your Date"
      />
    </>
  )
}
