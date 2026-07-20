import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"
import { CTABanner } from "@/components/shared/CTABanner"

const stats = [
  { value: "4.9", label: "Average Google rating" },
  { value: "620+", label: "Google reviews" },
  { value: "300+", label: "Brides styled since 2017" },
  { value: "11", label: "Years serving Andheri West" },
]

const stories = [
  {
    quote:
      "I've tried three other salons in Andheri West and none came close. My hair spa left my hair feeling healthier than it has in years, and nobody rushed me once.",
    name: "Priya Shah",
    role: "Regular client, 2 years",
    service: "Hair Spa & Keratin",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
  },
  {
    quote:
      "My bridal trial was exactly what I hoped for — they actually listened, adjusted twice without complaint, and the final look on my wedding day was flawless.",
    name: "Anjali Mehta",
    role: "Bridal client, 2025",
    service: "Signature Bridal Package",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
  },
  {
    quote:
      "The hygiene standards are visibly better than anywhere else nearby. Tools sealed, clean towels every time — small things that build real trust.",
    name: "Kavita Rao",
    role: "Regular client, 8 months",
    service: "Facials & Skin Care",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=300&auto=format&fit=crop",
  },
  {
    quote:
      "Booked the Luxury bridal package for a 3-event wedding. Having the same artist for mehendi through reception meant zero surprises — every look built on the last.",
    name: "Ritika Chandra",
    role: "Luxury Bridal client",
    service: "Luxury Bridal Package",
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=300&auto=format&fit=crop",
  },
  {
    quote:
      "Precision cut and colour correction after a botched job elsewhere. Aarav took the time to explain the process before touching a single strand.",
    name: "Meher Dsouza",
    role: "Regular client, 1 year",
    service: "Colour Correction",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
  },
  {
    quote:
      "The touch-up kit genuinely saved my reception look after hours of dancing. Small detail, but it mattered more than I expected.",
    name: "Neha Kulkarni",
    role: "Signature Bridal client",
    service: "Signature Bridal Package",
    img: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=300&auto=format&fit=crop",
  },
]

const googleReviews = [
  { name: "Sunita J.", rating: 5, text: "Booked last-minute for a facial before a wedding, and they still gave me the full unhurried experience. Highly recommend." },
  { name: "Farah K.", rating: 5, text: "Best keratin treatment I've had in Mumbai. Staff explained aftercare in detail — results still holding 3 months on." },
  { name: "Ritu M.", rating: 5, text: "Clean, professional, and the front desk actually remembers your name and preferences. Rare these days." },
  { name: "Devansh P.", rating: 5, text: "Took my mother for a spa day and she hasn't stopped talking about it. Booking her next one already." },
  { name: "Alisha T.", rating: 4, text: "Great service overall, only wish weekend slots were easier to get — book ahead if you can." },
  { name: "Karan V.", rating: 5, text: "Went in for a haircut, walked out actually looking like the reference photo for once. Will be back." },
]

export function TestimonialsPage() {
  const [index, setIndex] = useState(0)
  const current = stories[index]

  return (
    <>
      <SEO
        title="Client Testimonials"
        description="Read real client stories and reviews from Monsoon Salon & Spa, a premium salon in Andheri West, Mumbai."
        path="/testimonials"
      />
      <PageHero
        eyebrow="Client Voices"
        title="Stories from the chair."
        subtext="Real clients, real results — in their own words. Here's what keeps people coming back to Monsoon."
        image="https://images.unsplash.com/photo-1595475207225-428b62bda831?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Client enjoying a service at Monsoon Salon & Spa"
        breadcrumbLabel="Testimonials"
      />

      {/* Stats bar */}
      <section className="bg-white border-b border-border">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center md:text-left"
              >
                <p className="font-serif text-[34px] md:text-[42px] text-primary-text leading-none mb-2">{s.value}</p>
                <p className="text-[14px] text-secondary-text">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured story spotlight */}
      <section className="section-padding bg-background">
        <Container>
          <SectionHeading eyebrow="Featured Story" heading="One client, told in full." align="center" className="mb-14" />
          <div className="max-w-3xl mx-auto text-center relative">
            <Quote className="absolute -top-6 left-1/2 -translate-x-1/2 text-accent/15" size={56} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={current.img}
                  alt={current.name}
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow"
                />
                <p className="font-serif text-[22px] md:text-[28px] leading-[1.4] text-primary-text mb-6">
                  "{current.quote}"
                </p>
                <p className="text-[15px] font-semibold text-primary-text">{current.name}</p>
                <p className="text-[14px] text-secondary-text">{current.role}</p>
                <p className="eyebrow mt-3">{current.service}</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-6 mt-10">
              <button
                aria-label="Previous story"
                onClick={() => setIndex((i) => (i - 1 + stories.length) % stories.length)}
                className="p-2 text-secondary-text hover:text-accent transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {stories.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to story ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-6 bg-accent" : "w-1.5 bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                aria-label="Next story"
                onClick={() => setIndex((i) => (i + 1) % stories.length)}
                className="p-2 text-secondary-text hover:text-accent transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Story cards grid */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="More From Our Clients"
            heading="Every service, every story."
            subtext="A sample of the experiences clients have shared with us directly and on Google."
            className="mb-14"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="rounded-lg border border-border bg-background p-7 flex flex-col"
              >
                <Quote className="text-accent/25 mb-4" size={28} />
                <p className="text-[15px] leading-relaxed text-secondary-text mb-6 flex-1">"{s.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={s.img} alt={s.name} loading="lazy" decoding="async" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-[14px] font-semibold text-primary-text">{s.name}</p>
                    <p className="text-[12px] text-secondary-text">{s.service}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Google reviews */}
      <section className="section-padding bg-background">
        <Container>
          <SectionHeading
            eyebrow="From Google Reviews"
            heading="What people are saying online."
            align="center"
            className="mb-14"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {googleReviews.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="rounded-lg bg-white border border-border p-6"
              >
                <div className="flex items-center gap-1 mb-3" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={s < r.rating ? "fill-accent text-accent" : "text-border"}
                    />
                  ))}
                </div>
                <p className="text-[14px] leading-relaxed text-secondary-text mb-4">{r.text}</p>
                <p className="text-[13px] font-semibold text-primary-text">{r.name}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href="https://www.google.com/maps?q=Andheri+West,+Mumbai"
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="secondary">Read All Reviews on Google</Button>
            </a>
          </div>
        </Container>
      </section>

      <CTABanner
        eyebrow="Ready to Join Them?"
        heading="Your own Monsoon story starts with one appointment."
        subtext="Message us on WhatsApp or call to book — we'll take care of the rest."
        primaryLabel="WhatsApp to Book"
      />
    </>
  )
}
