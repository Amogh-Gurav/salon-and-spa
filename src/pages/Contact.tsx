import { useState, type FormEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Phone, MessageCircle, Clock, Mail, Camera, Share2 } from "lucide-react"
import { Container } from "@/components/ui/Container"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"

const hours = [
  { day: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
  { day: "Sunday", time: "11:00 AM – 6:00 PM" },
]

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "+91 98765 43210",
    action: "https://wa.me/919876543210",
    label: "Message Us",
  },
  {
    icon: Phone,
    title: "Call",
    detail: "+91 98765 43210",
    action: "tel:+919876543210",
    label: "Call Now",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "hello@monsoonsalonspa.in",
    action: "mailto:hello@monsoonsalonspa.in",
    label: "Send an Email",
  },
]

export function ContactPage() {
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
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Monsoon Salon & Spa — book an appointment, find our Andheri West location, hours, and WhatsApp contact."
        path="/contact"
      />
      <PageHero
        eyebrow="Get In Touch"
        title="We'd love to have you in the chair."
        subtext="Questions, bookings, or just want to know if we have a slot today — reach us however's easiest for you."
        image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Reception area at Monsoon Salon & Spa"
        breadcrumbLabel="Contact"
      />

      {/* Quick contact methods */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            eyebrow="Reach Us"
            heading="Three ways to say hello."
            align="center"
            className="mb-14"
          />
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactMethods.map((m, i) => (
              <motion.a
                key={m.title}
                href={m.action}
                target={m.title === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-lg border border-border bg-background p-8 text-center hover:border-accent/50 hover:shadow-md transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 transition-colors">
                  <m.icon size={22} className="text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-[19px] mb-2 text-primary-text">{m.title}</h3>
                <p className="text-[14px] text-secondary-text mb-1">{m.detail}</p>
                <p className="text-[13px] font-semibold text-accent mt-3">{m.label} →</p>
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* Map + form + details */}
      <section id="contact-form" className="section-padding bg-dark-surface text-dark-text">
        <Container>
          <div className="grid md:grid-cols-2 gap-14 items-start">
            <div>
              <p className="eyebrow text-[#D9A78C] mb-5">Visit or Book</p>
              <h2 className="font-serif text-[30px] md:text-[40px] leading-[1.15] mb-5">
                Find us in Andheri West.
              </h2>
              <p className="text-[17px] leading-[1.6] text-dark-text/80 mb-8 max-w-md">
                No pressure — tell us what you need below, and we'll confirm your appointment
                over WhatsApp.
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

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 text-dark-text/80 text-[15px]">
                  <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                  <p>
                    Monsoon Salon &amp; Spa, Shop 4, Silver Arc CHS,
                    <br />
                    Lokhandwala Road, Andheri West, Mumbai 400053
                  </p>
                </div>
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center gap-3 text-dark-text/80 text-[15px]">
                    <Clock size={18} className="text-accent shrink-0" />
                    <p>
                      {h.day}: <span className="text-dark-text">{h.time}</span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mb-8">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-dark-text/80 hover:text-accent hover:border-accent transition-colors"
                >
                  <Camera size={18} />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-dark-text/80 hover:text-accent hover:border-accent transition-colors"
                >
                  <Share2 size={18} />
                </a>
              </div>

              <div className="rounded-lg overflow-hidden aspect-[16/9] border border-white/10">
                <iframe
                  title="Monsoon Salon & Spa location"
                  src="https://www.google.com/maps?q=Andheri+West,+Mumbai&output=embed"
                  loading="lazy"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-8 relative overflow-hidden min-h-[480px]">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0 }} className="space-y-5">
                    <div>
                      <label htmlFor="c-name" className="text-[13px] text-dark-text/60 mb-1.5 block">
                        Name
                      </label>
                      <input
                        id="c-name"
                        required
                        className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-phone" className="text-[13px] text-dark-text/60 mb-1.5 block">
                          Phone
                        </label>
                        <input
                          id="c-phone"
                          required
                          type="tel"
                          className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors"
                          placeholder="+91"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-email" className="text-[13px] text-dark-text/60 mb-1.5 block">
                          Email (optional)
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors"
                          placeholder="you@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="c-service" className="text-[13px] text-dark-text/60 mb-1.5 block">
                        Service Interest
                      </label>
                      <select
                        id="c-service"
                        className="w-full h-12 rounded-sm bg-transparent border border-white/20 px-4 text-[15px] text-dark-text focus:border-accent transition-colors"
                      >
                        <option className="text-black">Hair Styling &amp; Cuts</option>
                        <option className="text-black">Hair Spa &amp; Keratin</option>
                        <option className="text-black">Facials &amp; Skin Care</option>
                        <option className="text-black">Bridal Makeup</option>
                        <option className="text-black">Massage &amp; Body Spa</option>
                        <option className="text-black">Nails, Wax &amp; Threading</option>
                        <option className="text-black">Something Else</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="c-notes" className="text-[13px] text-dark-text/60 mb-1.5 block">
                        Notes (optional)
                      </label>
                      <textarea
                        id="c-notes"
                        rows={3}
                        className="w-full rounded-sm bg-transparent border border-white/20 px-4 py-3 text-[15px] text-dark-text placeholder:text-dark-text/40 focus:border-accent transition-colors resize-none"
                        placeholder="Preferred date/time, questions, etc."
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full justify-center" disabled={submitting}>
                      {submitting ? "Sending…" : "Request Appointment"}
                    </Button>
                    <p className="text-[12px] text-dark-text/50 text-center">
                      This form doesn't submit anywhere yet — please WhatsApp or call to confirm bookings.
                    </p>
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
                      We've received your request and will confirm your appointment via WhatsApp shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
