import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, CalendarCheck, ShieldCheck, Gem, Wallet } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"
import { CTABanner } from "@/components/shared/CTABanner"
import { cn } from "@/lib/utils"

type FaqCategory = {
  id: string
  label: string
  icon: typeof CalendarCheck
  faqs: { q: string; a: string }[]
}

const categories: FaqCategory[] = [
  {
    id: "booking",
    label: "Booking & Appointments",
    icon: CalendarCheck,
    faqs: [
      {
        q: "Do I need to book in advance, or are walk-ins welcome?",
        a: "Walk-ins are welcome based on availability, but we recommend booking via WhatsApp or a call to guarantee your preferred time — especially for bridal or weekend appointments.",
      },
      {
        q: "How do I reschedule or cancel an appointment?",
        a: "Message us on WhatsApp or call at least 4 hours before your slot and we'll happily move or cancel it — no charge for reasonable notice.",
      },
      {
        q: "Can I request a specific stylist?",
        a: "Yes — let us know your preference when booking via WhatsApp or phone and we'll do our best to accommodate it.",
      },
      {
        q: "How far in advance should I book bridal services?",
        a: "We recommend a consultation at least 2–3 months before your wedding date to allow time for trials and adjustments, though we can accommodate shorter timelines where possible.",
      },
    ],
  },
  {
    id: "hygiene",
    label: "Hygiene & Safety",
    icon: ShieldCheck,
    faqs: [
      {
        q: "What hygiene standards do you follow?",
        a: "All tools are sterilised in a UV cabinet between every client, we use sealed single-use items for waxing and threading, and our space is cleaned throughout the day — not just at opening.",
      },
      {
        q: "Do you offer patch tests before colour or chemical treatments?",
        a: "Yes, we recommend a patch test 48 hours before any colour, keratin, or chemical service, particularly for first-time clients — just ask when booking.",
      },
      {
        q: "What products and brands do you use?",
        a: "We work with premium, dermatologically-tested product lines including L'Oréal Professionnel, Kérastase, and Dermalogica, suited to Mumbai's climate. Full details are shared during your consultation.",
      },
    ],
  },
  {
    id: "bridal",
    label: "Bridal Services",
    icon: Gem,
    faqs: [
      {
        q: "Do you travel to venues outside Andheri West?",
        a: "Yes, for Signature and Luxury bridal packages we travel across Mumbai and nearby destination venues. Travel charges are confirmed at consultation based on location.",
      },
      {
        q: "What if I want to change my look after the trial?",
        a: "That's exactly what the trial is for. Adjustments after your trial are included in Signature and Luxury packages at no extra cost.",
      },
      {
        q: "Do you offer packages for the groom or family members?",
        a: "Yes — ask during your consultation. We can put together a coordinated look for groom, parents, and bridal party alongside the bride's package.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & Payments",
    icon: Wallet,
    faqs: [
      {
        q: "How much do your services cost?",
        a: "Pricing varies by service and stylist seniority. Hair and skin services generally start from ₹800, with full package pricing shared during consultation or on our Services page.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept UPI, all major cards, and cash. Bridal package bookings require a partial advance to secure your date.",
      },
      {
        q: "Do you offer any membership or loyalty discounts?",
        a: "Yes — regular clients can ask about our loyalty programme, which offers discounted rates after your fifth visit within a calendar year.",
      },
    ],
  },
]

export function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const current = categories.find((c) => c.id === activeCategory) ?? categories[0]

  return (
    <>
      <SEO
        title="FAQs"
        description="Answers to common questions about booking, pricing, hygiene, and what to expect at Monsoon Salon & Spa in Andheri West, Mumbai."
        path="/faq"
      />
      <PageHero
        eyebrow="Good to Know"
        title="Frequently asked questions."
        subtext="Everything clients usually ask before their first visit, organised so you can find your answer fast."
        image="https://images.unsplash.com/photo-1595475207225-428b62bda831?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Reception desk at Monsoon Salon & Spa"
        breadcrumbLabel="FAQ"
      />

      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="Browse by Topic"
            heading="Find your answer."
            align="center"
            className="mb-14"
          />

          <div className="grid md:grid-cols-[260px_1fr] gap-10 max-w-5xl mx-auto">
            {/* Category nav */}
            <nav className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0" aria-label="FAQ categories">
              {categories.map((c) => {
                const isActive = c.id === activeCategory
                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      setActiveCategory(c.id)
                      setOpenIndex(0)
                    }}
                    className={cn(
                      "flex items-center gap-3 shrink-0 text-left px-4 py-3.5 rounded-lg border text-[14px] font-medium transition-all duration-200 whitespace-nowrap md:whitespace-normal",
                      isActive
                        ? "bg-accent text-[#FBF7F2] border-accent shadow-sm"
                        : "bg-background border-border text-secondary-text hover:border-accent/50 hover:text-accent"
                    )}
                  >
                    <c.icon size={17} strokeWidth={1.75} />
                    {c.label}
                  </button>
                )
              })}
            </nav>

            {/* Accordion */}
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {current.faqs.map((f, i) => {
                    const isOpen = openIndex === i
                    return (
                      <div key={f.q} className="border-b border-border">
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : i)}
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
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>

      <CTABanner
        eyebrow="Still Have Questions?"
        heading="We're happy to talk it through."
        subtext="Message us on WhatsApp or give us a call — no question is too small."
      />
    </>
  )
}
