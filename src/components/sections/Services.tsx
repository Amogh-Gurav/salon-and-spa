import { motion } from "framer-motion"
import { Scissors, Sparkles, Droplets, Wand2, Flower2, HandHelping } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"

const services = [
  {
    icon: Scissors,
    name: "Hair Styling & Cuts",
    desc: "Precision cuts and styling tailored to your face and lifestyle.",
    img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Droplets,
    name: "Hair Spa & Keratin",
    desc: "Deep-repair rituals that restore softness, shine, and strength.",
    img: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Sparkles,
    name: "Facials & Skin Care",
    desc: "Radiance-focused treatments customised to your skin's needs.",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Wand2,
    name: "Bridal Makeup",
    desc: "A dedicated journey from consultation to your final look.",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Flower2,
    name: "Massage & Body Spa",
    desc: "Calming therapies designed to melt away city tension.",
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: HandHelping,
    name: "Nails, Wax & Threading",
    desc: "Quick, precise finishing touches for a polished everyday look.",
    img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?q=80&w=800&auto=format&fit=crop",
  },
]

export function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="What We Offer"
            heading="Every service, considered."
            subtext="A curated menu — no filler, no upsell pressure. Just what genuinely suits you."
          />
          <Button variant="secondary" className="hidden md:inline-flex shrink-0">
            View All Services
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="group rounded-lg overflow-hidden bg-background border border-border shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy" decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <s.icon size={20} className="text-accent mb-3" strokeWidth={1.5} />
                <h3 className="font-serif text-[22px] mb-2 text-primary-text">{s.name}</h3>
                <p className="text-[15px] text-secondary-text leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Button variant="secondary" className="md:hidden mt-8">
          View All Services
        </Button>
      </Container>
    </section>
  )
}
