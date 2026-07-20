import { motion } from "framer-motion"
import { Container } from "@/components/ui/Container"
import { PageHero } from "@/components/shared/PageHero"
import { SEO } from "@/components/shared/SEO"

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you contact us via WhatsApp, phone, or our contact form, we may collect your name, phone number, email address, and any details you choose to share about your appointment preferences. We do not collect payment information through this website.",
  },
  {
    title: "2. How We Use Your Information",
    body: "Information you provide is used solely to respond to enquiries, confirm and manage appointments, and — with your consent — send occasional updates about offers or availability. We do not sell or rent your information to third parties.",
  },
  {
    title: "3. WhatsApp & Third-Party Communication",
    body: "Messages sent via our WhatsApp link are subject to WhatsApp's own privacy policy. We recommend reviewing Meta's WhatsApp privacy terms if you have concerns about that channel specifically.",
  },
  {
    title: "4. Cookies & Website Analytics",
    body: "This website may use basic, privacy-respecting analytics to understand how visitors use our pages, such as which sections are most viewed. This data is aggregated and not used to identify individual visitors.",
  },
  {
    title: "5. Data Retention",
    body: "Enquiry and appointment details are retained only as long as necessary to provide our services and meet reasonable business record-keeping needs, after which they are securely deleted on request.",
  },
  {
    title: "6. Your Rights",
    body: "You may request access to, correction of, or deletion of any personal information we hold about you at any time by contacting us directly via WhatsApp, phone, or email.",
  },
  {
    title: "7. Changes to This Policy",
    body: "We may update this policy from time to time to reflect changes in our practices. The most current version will always be available on this page.",
  },
  {
    title: "8. Contact Us",
    body: "For any questions about this Privacy Policy or how your information is handled, please reach out via WhatsApp at +91 98765 43210 or email hello@monsoonsalonspa.in.",
  },
]

export function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="How Monsoon Salon & Spa collects, uses, and protects the information shared with us by clients and visitors."
        path="/privacy-policy"
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy."
        subtext="How Monsoon Salon & Spa collects, uses, and protects the information you share with us."
        image="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1800&auto=format&fit=crop"
        imageAlt="Interior of Monsoon Salon & Spa"
        breadcrumbLabel="Privacy Policy"
        dark={false}
      />

      <section className="section-padding bg-white">
        <Container>
          <div className="max-w-2xl mx-auto">
            <p className="text-[14px] text-secondary-text mb-12">Last updated: July 2026</p>

            <div className="space-y-12">
              {sections.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                >
                  <h2 className="font-serif text-[22px] mb-3 text-primary-text">{s.title}</h2>
                  <p className="text-[15px] leading-[1.75] text-secondary-text">{s.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
