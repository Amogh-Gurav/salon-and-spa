import { motion } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"

const rows = [
  {
    title: "Bridal specialists, not a side offering",
    text: "Bridal is a dedicated practice at Monsoon — from the first consultation to the final touch-up on your wedding day, with a portfolio of real transformations to prove it.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Hygiene you can see, not just claim",
    text: "Sterilised tools, certified products, and a visibly clean, calm space — every visit, no exceptions.",
    img: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Never rushed, always tailored",
    text: "Every appointment is paced to you. No overbooked chairs, no assembly-line service — just unhurried, expert attention.",
    img: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=1000&auto=format&fit=crop",
  },
]

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-background">
      <Container>
        <SectionHeading
          eyebrow="Why Monsoon"
          heading="Not just another salon in Andheri West."
          subtext="Here's what actually sets the experience apart."
          className="mb-16"
        />

        <div className="flex flex-col gap-20 md:gap-28">
          {rows.map((r, i) => (
            <div
              key={r.title}
              className={`grid md:grid-cols-12 gap-8 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="md:col-span-5"
              >
                <div className="rounded-lg overflow-hidden aspect-[4/3]">
                  <img src={r.img} alt={r.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="md:col-span-7"
              >
                <h3 className="font-serif text-[26px] md:text-[30px] mb-4 text-primary-text">
                  {r.title}
                </h3>
                <p className="text-[17px] leading-[1.7] text-secondary-text max-w-lg">{r.text}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
