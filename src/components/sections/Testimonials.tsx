import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Container } from "@/components/ui/Container"

const testimonials = [
  {
    quote:
      "I've tried three other salons in Andheri West and none came close. My hair spa left my hair feeling healthier than it has in years, and nobody rushed me once.",
    name: "Priya Shah",
    role: "Regular client, 2 years",
  },
  {
    quote:
      "My bridal trial was exactly what I hoped for — they actually listened, adjusted twice without complaint, and the final look on my wedding day was flawless.",
    name: "Anjali Mehta",
    role: "Bridal client",
  },
  {
    quote:
      "The hygiene standards are visibly better than anywhere else nearby. Tools sealed, clean towels every time — small things that build real trust.",
    name: "Kavita Rao",
    role: "Regular client, 8 months",
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 8000)
    return () => clearInterval(t)
  }, [paused])

  const current = testimonials[index]

  return (
    <section
      id="testimonials"
      className="section-padding bg-background"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow mb-8">Client Voices</p>

          <div className="relative min-h-[220px] flex items-center justify-center" aria-live="polite">
            <Quote className="absolute -top-2 left-1/2 -translate-x-1/2 text-accent/20" size={48} />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-serif text-[22px] md:text-[28px] leading-[1.4] text-primary-text mb-6">
                  "{current.quote}"
                </p>
                <p className="text-[15px] font-semibold text-primary-text">{current.name}</p>
                <p className="text-[14px] text-secondary-text">{current.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              aria-label="Previous testimonial"
              onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
              className="p-2 text-secondary-text hover:text-accent transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-accent" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next testimonial"
              onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
              className="p-2 text-secondary-text hover:text-accent transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
