import { SEO } from "@/components/shared/SEO"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Services } from "@/components/sections/Services"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { BridalHighlight } from "@/components/sections/BridalHighlight"
import { Gallery } from "@/components/sections/Gallery"
import { Testimonials } from "@/components/sections/Testimonials"
import { PricingPreview } from "@/components/sections/PricingPreview"
import { FAQ } from "@/components/sections/FAQ"
import { Contact } from "@/components/sections/Contact"

export function Home() {
  return (
    <>
      <SEO
        title="Monsoon Salon & Spa | Premium Salon in Andheri West, Mumbai"
        description="Monsoon Salon & Spa — premium hair, skin, and bridal beauty in Andheri West, Mumbai. Book your appointment for an effortless, luxurious experience."
        path="/"
      />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <BridalHighlight />
      <Gallery />
      <Testimonials />
      <PricingPreview />
      <FAQ />
      <Contact />
    </>
  )
}
