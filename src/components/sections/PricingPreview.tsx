import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Essential",
    price: "₹1,500",
    unit: "starting",
    features: ["Hair styling & blow-dry", "Threading & waxing", "Express manicure"],
    highlighted: false,
  },
  {
    name: "Signature",
    price: "₹4,500",
    unit: "starting",
    features: ["Hair spa & keratin", "Signature facial", "Full body massage", "Priority scheduling"],
    highlighted: true,
  },
  {
    name: "Bridal",
    price: "Custom",
    unit: "consultation-based",
    features: ["Dedicated bridal consultation", "Trial + wedding day session", "Personal stylist", "Touch-up kit included"],
    highlighted: false,
  },
]

export function PricingPreview() {
  return (
    <section id="pricing" className="section-padding bg-white">
      <Container>
        <SectionHeading
          eyebrow="Transparent Pricing"
          heading="Know before you book."
          subtext="Starting prices, no hidden costs — full menu available on request."
          align="center"
          className="mb-14"
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {tiers.map((t, i) => (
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
                  : "bg-background border-border"
              )}
            >
              <p className={cn("eyebrow mb-3", t.highlighted ? "text-[#F0C9B0]" : "")}>{t.name}</p>
              <p className="font-serif text-[36px] mb-1">{t.price}</p>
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
              <Button
                variant={t.highlighted ? "primary" : "secondary"}
                className={t.highlighted ? "w-full justify-center" : ""}
              >
                {t.highlighted ? "Book Signature" : "Learn More"}
              </Button>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[14px] text-secondary-text mt-10">
          <a href="#contact" className="text-accent hover:text-accent-dark underline underline-offset-4">
            See full pricing
          </a>{" "}
          for the complete service menu.
        </p>
      </Container>
    </section>
  )
}
