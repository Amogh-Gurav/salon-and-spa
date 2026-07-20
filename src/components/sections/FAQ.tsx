import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"

const faqs = [
  {
    q: "Do I need to book in advance, or are walk-ins welcome?",
    a: "Walk-ins are welcome based on availability, but we recommend booking via WhatsApp or a call to guarantee your preferred time — especially for bridal or weekend appointments.",
  },
  {
    q: "What hygiene standards do you follow?",
    a: "All tools are sterilised between every client, we use sealed single-use items where applicable, and our space is cleaned throughout the day — not just at opening.",
  },
  {
    q: "How far in advance should I book bridal services?",
    a: "We recommend a consultation at least 2–3 months before your wedding date to allow time for trials and adjustments, though we can accommodate shorter timelines where possible.",
  },
  {
    q: "What products and brands do you use?",
    a: "We work with premium, dermatologically-tested product lines suited to Mumbai's climate — full details are shared during your consultation.",
  },
  {
    q: "Can I request a specific stylist?",
    a: "Yes — let us know your preference when booking via WhatsApp or phone and we'll do our best to accommodate it.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section-padding bg-background">
      <Container>
        <SectionHeading
          eyebrow="Good to Know"
          heading="Frequently asked questions."
          align="center"
          className="mb-12"
        />

        <div className="max-w-xl mx-auto">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="border-b border-border">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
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
  )
}
