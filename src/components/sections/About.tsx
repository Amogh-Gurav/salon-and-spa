import { motion } from "framer-motion"
import { Container } from "@/components/ui/Container"

export function About() {
  return (
    <section id="about" className="section-padding bg-background">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="eyebrow mb-5 justify-center flex">Our Philosophy</p>
          <h2 className="font-serif text-[26px] md:text-[36px] leading-[1.25] mb-6 text-primary-text">
            Monsoon was founded on a simple belief: beauty rituals
            shouldn't feel transactional.
          </h2>
          <p className="text-[17px] leading-[1.7] text-secondary-text mb-8 md:mb-0">
            Every visit is treated as a small, restorative escape from the
            city — considered space, unhurried time, and stylists who take
            the time to understand exactly what will suit you. Not the
            fastest chair in Andheri West. The one worth waiting for.
          </p>

          {/* Mobile-only: "10+ years" proof point, relocated from the mobile
              hero (kept in the hero for md+ as a floating card). */}
          <div className="md:hidden inline-flex items-center gap-3 bg-surface border border-border rounded-lg px-5 py-4 text-left">
            <p className="font-serif text-2xl text-primary-text leading-none">10+</p>
            <p className="text-[13px] text-secondary-text leading-snug max-w-[180px]">
              Years crafting bridal &amp; luxury transformations
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
