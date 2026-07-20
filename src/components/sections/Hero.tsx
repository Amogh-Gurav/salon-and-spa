import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/Button"
import { useNavigate } from "@/lib/router"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const root = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced) {
        gsap.set(
          [".hero-eyebrow", ".hero-headline", ".hero-sub", ".hero-cta", ".hero-image", ".hero-scroll"],
          { opacity: 1, y: 0, scale: 1 }
        )
        return
      }

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } })
      tl.fromTo(".hero-eyebrow", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.1)
        .fromTo(".hero-headline", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 0.25)
        .fromTo(".hero-sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.4)
        .fromTo(".hero-cta", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 0.55)
        .fromTo(
          ".hero-image",
          { opacity: 0, scale: 1.02 },
          { opacity: 1, scale: 1, duration: 0.9 },
          0.2
        )
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.4)

      // slow ambient Ken Burns loop, decoupled from entrance
      gsap.to(imgRef.current, {
        scale: 1.04,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={root}
      className="relative min-h-[92vh] md:min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <Container className="grid md:grid-cols-12 gap-10 md:gap-8 items-center w-full">
        <div className="md:col-span-5 order-2 md:order-1">
          <p className="hero-eyebrow eyebrow mb-5">Andheri West, Mumbai</p>
          <h1 className="hero-headline font-serif text-[40px] md:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] mb-6">
            Effortless luxury,
            <br />
            every single visit.
          </h1>
          <p className="hero-sub text-[17px] md:text-[19px] leading-[1.6] text-secondary-text mb-8 max-w-md">
            Premium hair, skin, and bridal beauty — crafted with quiet
            expertise, never rushed, always tailored to you.
          </p>
          <div className="hero-cta flex flex-wrap items-center gap-6">
            <Button size="lg" onClick={() => navigate("/contact#contact-form")}>
              Book Appointment
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate("/services")}>
              View Services
            </Button>
          </div>
        </div>

        <div className="md:col-span-7 order-1 md:order-2 relative">
          <div className="hero-image relative rounded-xl md:rounded-l-[32px] md:rounded-r-none overflow-hidden aspect-[4/5] md:aspect-[16/11] -mx-5 md:mx-0 md:-mr-16 lg:-mr-16">
            <div ref={imgRef} className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600&auto=format&fit=crop"
                alt="Softly lit interior of Monsoon Salon & Spa, Andheri West"
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />

            <div className="absolute bottom-6 left-6 bg-white/80 backdrop-blur-md rounded-lg shadow-md px-5 py-4 max-w-[180px]">
              <p className="font-serif text-2xl text-primary-text leading-none mb-1">10+</p>
              <p className="text-[13px] text-secondary-text leading-snug">
                Years crafting bridal &amp; luxury transformations
              </p>
            </div>
          </div>
        </div>
      </Container>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-secondary-text">
        <span className="text-[12px] tracking-[0.1em] uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </div>
    </section>
  )
}
