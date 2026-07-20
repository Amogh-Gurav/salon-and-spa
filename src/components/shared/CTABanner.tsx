import { motion } from "framer-motion"
import { MessageCircle, Phone } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"

type Props = {
  eyebrow: string
  heading: string
  subtext: string
  primaryLabel?: string
  secondaryLabel?: string
}

export function CTABanner({
  eyebrow,
  heading,
  subtext,
  primaryLabel = "WhatsApp Us",
  secondaryLabel = "Call Now",
}: Props) {
  return (
    <section className="section-padding bg-dark-surface text-dark-text">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-xl mx-auto text-center"
        >
          <p className="eyebrow text-[#D9A78C] mb-5 justify-center flex">{eyebrow}</p>
          <h2 className="font-serif text-[30px] md:text-[42px] leading-[1.15] mb-5">{heading}</h2>
          <p className="text-[17px] leading-[1.6] text-dark-text/80 mb-9">{subtext}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
              <Button size="lg" className="w-full sm:w-auto">
                <MessageCircle size={18} /> {primaryLabel}
              </Button>
            </a>
            <a href="tel:+919876543210">
              <Button
                size="lg"
                className="w-full sm:w-auto !bg-transparent !text-dark-text border border-white/20 hover:!bg-white/10"
              >
                <Phone size={18} /> {secondaryLabel}
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
