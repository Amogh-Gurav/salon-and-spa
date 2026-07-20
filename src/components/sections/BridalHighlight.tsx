import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/Button"

gsap.registerPlugin(ScrollTrigger)

export function BridalHighlight() {
  const root = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo(
          ".bridal-heading",
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: root.current, start: "top 70%" },
          }
        )
        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        })
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="bridal" ref={root} className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 -top-[10%] h-[120%]">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1800&auto=format&fit=crop"
          alt="Bridal makeup transformation at Monsoon Salon & Spa"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
      </div>

      <div className="relative z-10 container-luxury py-24 text-dark-text">
        <p className="eyebrow text-[#F0C9B0] mb-5">The Bridal Journey</p>
        <h2 className="bridal-heading font-serif text-[36px] md:text-[56px] leading-[1.1] max-w-2xl mb-6">
          Your wedding day deserves its own chapter.
        </h2>
        <p className="text-[17px] md:text-[19px] leading-[1.6] max-w-xl text-dark-text/85 mb-8">
          From first consultation to trials to the final touch-up — a
          dedicated bridal experience, not a rushed add-on.
        </p>
        <Button size="lg">Explore Bridal</Button>
      </div>
    </section>
  )
}
