import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Scissors,
  Droplets,
  Sparkles,
  Wand2,
  Flower2,
  HandHelping,
  ChevronDown,
  MessageSquare,
  CalendarCheck,
  Sparkle,
  Smile,
} from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"
import { CTABanner } from "@/components/shared/CTABanner"
import { cn } from "@/lib/utils"

const categories = [
  {
    key: "hair",
    label: "Hair",
    icon: Scissors,
    items: [
      { name: "Precision Haircut & Style", price: "₹900 – ₹1,800" },
      { name: "Blow-Dry & Finish", price: "₹600 – ₹1,200" },
      { name: "Global Colour", price: "₹2,800 onwards" },
      { name: "Balayage / Highlights", price: "₹4,500 onwards" },
      { name: "Keratin Smoothening", price: "₹5,500 onwards" },
      { name: "Deep-Repair Hair Spa", price: "₹1,800 onwards" },
    ],
  },
  {
    key: "skin",
    label: "Skin & Facials",
    icon: Sparkles,
    items: [
      { name: "Signature Radiance Facial", price: "₹2,200" },
      { name: "Deep Cleanse & Detox Facial", price: "₹2,500" },
      { name: "Anti-Ageing Facial", price: "₹3,200" },
      { name: "De-Tan & Brightening Treatment", price: "₹1,500" },
      { name: "Express Clean-Up", price: "₹900" },
    ],
  },
  {
    key: "bridal",
    label: "Bridal",
    icon: Wand2,
    items: [
      { name: "Bridal Trial Session", price: "₹4,000" },
      { name: "Wedding Day Makeup & Hair", price: "₹18,000 onwards" },
      { name: "Sangeet / Reception Look", price: "₹9,000 onwards" },
      { name: "Full Bridal Package (see Bridal page)", price: "Custom" },
    ],
  },
  {
    key: "body",
    label: "Massage & Body Spa",
    icon: Flower2,
    items: [
      { name: "Swedish Relaxation Massage (60 min)", price: "₹2,200" },
      { name: "Deep Tissue Massage (60 min)", price: "₹2,600" },
      { name: "Body Polishing & Glow", price: "₹3,000" },
      { name: "Aromatherapy Ritual (90 min)", price: "₹3,800" },
    ],
  },
  {
    key: "nails",
    label: "Nails, Wax & Threading",
    icon: HandHelping,
    items: [
      { name: "Express Manicure", price: "₹500" },
      { name: "Gel Manicure & Pedicure", price: "₹1,600" },
      { name: "Full Body Waxing", price: "₹1,800 onwards" },
      { name: "Threading (Eyebrow / Upper Lip)", price: "₹80 onwards" },
    ],
  },
]

const process = [
  {
    icon: MessageSquare,
    title: "Reach Out",
    text: "Message us on WhatsApp or call to share what you're looking for — no account or app needed.",
  },
  {
    icon: CalendarCheck,
    title: "Pick a Time",
    text: "We'll confirm a slot that actually works for you, with realistic timing — not overbooked.",
  },
  {
    icon: Sparkle,
    title: "Your Appointment",
    text: "Arrive, relax, and let your stylist or therapist take it from there. Unhurried, always.",
  },
  {
    icon: Smile,
    title: "Leave Happy",
    text: "We'll check the result with you before you leave — and follow up with aftercare tips if needed.",
  },
]

const faqs = [
  {
    q: "Are these prices fixed, or can they vary?",
    a: "Prices shown are typical starting ranges. Exact pricing depends on hair length/thickness, product used, and specific requirements — always confirmed before we begin, never as a surprise at checkout.",
  },
  {
    q: "Do you offer packages or memberships?",
    a: "Yes — ask about our Signature membership when you visit, which bundles hair spa, facials, and grooming at a reduced rate for regular clients.",
  },
  {
    q: "Can I combine multiple services in one visit?",
    a: "Absolutely, and it's common — just let us know when booking so we can allocate enough time and the right specialists.",
  },
  {
    q: "What if I'm not sure which service I need?",
    a: "That's what the consultation is for. Tell us the outcome you want and we'll recommend the right service — we'd rather under-sell than upsell.",
  },
]

export function ServicesPage() {
  const [active, setActive] = useState(categories[0].key)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const activeCategory = categories.find((c) => c.key === active)!

  return (
    <>
      <SEO
        title="Services & Pricing"
        description="Explore the full service menu at Monsoon Salon & Spa — hair, skin, bridal, body, and finishing treatments in Andheri West, Mumbai."
        path="/services"
      />
      <PageHero
        eyebrow="What We Offer"
        title="Every service, considered."
        subtext="A full, transparent menu — hair, skin, bridal, body, and finishing touches. No filler, no upsell pressure."
        image="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Stylist at work in Monsoon Salon & Spa"
        breadcrumbLabel="Services"
      />

      {/* Category browser */}
      <section id="menu" className="section-padding bg-background">
        <Container>
          <SectionHeading
            eyebrow="Full Service Menu"
            heading="Browse by category."
            subtext="Starting prices below — final pricing is always confirmed at consultation."
            className="mb-12"
          />

          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-md border text-[14px] font-medium transition-colors duration-200",
                  active === c.key
                    ? "bg-accent text-[#FBF7F2] border-accent"
                    : "bg-white text-primary-text/80 border-border hover:border-accent hover:text-accent"
                )}
              >
                <c.icon size={16} strokeWidth={1.75} />
                {c.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="bg-white border border-border rounded-lg overflow-hidden"
            >
              {activeCategory.items.map((item, i) => (
                <div
                  key={item.name}
                  className={cn(
                    "flex items-center justify-between gap-4 px-6 py-5",
                    i !== activeCategory.items.length - 1 && "border-b border-border"
                  )}
                >
                  <span className="text-[16px] text-primary-text">{item.name}</span>
                  <span className="text-[15px] font-medium text-accent whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      {/* Booking process */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="How It Works"
            heading="Booking is simple — on purpose."
            align="center"
            className="mb-14"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center mb-5">
                  <p.icon size={20} className="text-accent" strokeWidth={1.5} />
                </div>
                <p className="eyebrow mb-2">Step {i + 1}</p>
                <h3 className="font-serif text-[19px] mb-2 text-primary-text">{p.title}</h3>
                <p className="text-[14px] leading-relaxed text-secondary-text">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Category deep dive images */}
      <section className="section-padding bg-background">
        <Container>
          <SectionHeading
            eyebrow="A Closer Look"
            heading="Signature treatments, in detail."
            className="mb-14"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Droplets,
                title: "Deep-Repair Hair Spa",
                text: "A restorative ritual for chemically treated or humidity-stressed hair — steam-infused conditioning followed by a scalp massage that most clients say they'd happily book on its own.",
                img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop",
              },
              {
                icon: Sparkles,
                title: "Signature Radiance Facial",
                text: "A customised, skin-type-specific facial using dermatologically-tested products — built around your actual skin that day, not a fixed 45-minute routine.",
                img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
              },
              {
                icon: Flower2,
                title: "Aromatherapy Ritual",
                text: "A 90-minute full-body treatment combining massage techniques with essential oils chosen at your consultation — genuinely built to slow your whole day down.",
                img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
              },
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg overflow-hidden bg-white border border-border"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <s.icon size={20} className="text-accent mb-3" strokeWidth={1.5} />
                  <h3 className="font-serif text-[20px] mb-2 text-primary-text">{s.title}</h3>
                  <p className="text-[14px] leading-relaxed text-secondary-text">{s.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading eyebrow="Good to Know" heading="Service FAQs." align="center" className="mb-12" />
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
        eyebrow="Ready to Book"
        heading="Tell us what you need — we'll take it from there."
        subtext="Message us your preferred service and time, and we'll confirm within the day."
      />
    </>
  )
}
