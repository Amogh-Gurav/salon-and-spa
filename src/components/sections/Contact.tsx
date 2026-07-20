import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Phone, MessageCircle } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"

export function Contact() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 900)
  }

  return (
    <section id="contact" className="section-padding bg-dark-surface text-dark-text">
      <Container>
        <div className="grid md:grid-cols-2 gap-14 items-start">
          <div>
            <p className="eyebrow text-[#D9A78C] mb-5">Ready When You Are</p>
            <h2 className="font-serif text-[34px] md:text-[44px] leading-[1.15] mb-5">
              Book your appointment.
            </h2>
            <p className="text-[17px] leading-[1.6] text-dark-text/80 mb-8 max-w-md">
              No pressure — just tell us what you need, and we'll take care
              of the rest.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">
                <Button size="lg" className="w-full sm:w-auto">
                  <MessageCircle size={18} /> WhatsApp Us
                </Button>
              </a>
              <a href="tel:+919876543210">
                <Button
                  size="lg"
                  className="w-full sm:w-auto !bg-transparent !text-dark-text border border-white/20 hover:!bg-white/10"
                >
                  <Phone size={18} /> Call Now
                </Button>
              </a>
            </div>

            <div className="flex items-start gap-3 text-dark-text/80 text-[15px] mb-2">
              <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
              <p>Andheri West, Mumbai — near Lokhandwala / Oshiwara</p>
            </div>

            <div className="rounded-lg overflow-hidden mt-6 aspect-[16/9] border border-white/10">
              <iframe
                title="Monsoon Salon & Spa location"
                src="https://www.google.com/maps?q=Andheri+West,+Mumbai&output=embed"
                loading="lazy"
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-lg p-8 relative overflow-hidden min-h-[420px]">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <label htmlFor="name" className="text-[13px] text-dark-text/60 mb-1.5 block">
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-[13px] text-dark-text/60 mb-1.5 block">
                      Phone
                    </label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors"
                      placeholder="+91"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="text-[13px] text-dark-text/60 mb-1.5 block">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text focus:border-accent transition-colors"
                    >
                      <option className="text-black">Hair Styling & Cuts</option>
                      <option className="text-black">Hair Spa & Keratin</option>
                      <option className="text-black">Facials & Skin Care</option>
                      <option className="text-black">Bridal Makeup</option>
                      <option className="text-black">Massage & Body Spa</option>
                      <option className="text-black">Nails, Wax & Threading</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="notes" className="text-[13px] text-dark-text/60 mb-1.5 block">
                      Notes (optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      className="w-full rounded-sm bg-transparent border border-white/20 px-4 py-3 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors resize-none"
                      placeholder="Preferred date/time, questions, etc."
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full justify-center" disabled={submitting}>
                    {submitting ? "Sending…" : "Request Appointment"}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-5">
                    <MessageCircle size={26} className="text-accent" />
                  </div>
                  <h3 className="font-serif text-[24px] mb-2">Thank you.</h3>
                  <p className="text-dark-text/70 text-[15px] max-w-xs">
                    We've received your request and will confirm your
                    appointment via WhatsApp shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
