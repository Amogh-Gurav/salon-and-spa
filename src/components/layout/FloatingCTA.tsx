import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Phone, MessageCircle } from "lucide-react"

export function FloatingCTA() {
  const [visible, setVisible] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setVisible(window.scrollY > window.innerHeight * 0.6)
        ticking = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* Desktop / tablet floating WhatsApp button */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          visible
            ? { opacity: 1, scale: prefersReducedMotion ? 1 : [1, 1.05, 1] }
            : { opacity: 0, scale: 0.8 }
        }
        transition={{
          duration: 0.4,
          scale: prefersReducedMotion ? { duration: 0.2 } : { repeat: Infinity, duration: 6, ease: "easeInOut" },
        }}
        className="hidden md:flex fixed bottom-8 right-8 z-40 items-center justify-center w-16 h-16 rounded-full bg-accent text-[#FBF7F2] shadow-lg hover:scale-105 active:scale-95 transition-transform"
      >
        <MessageCircle size={26} />
      </motion.a>

      {/* Mobile sticky bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={visible ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden fixed bottom-0 inset-x-0 z-40 flex bg-background/90 backdrop-blur-xl border-t border-border"
      >
        <a
          href="tel:+919876543210"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-[15px] font-semibold text-primary-text border-r border-border"
        >
          <Phone size={18} /> Call
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-[15px] font-semibold text-[#FBF7F2] bg-accent"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
      </motion.div>
    </>
  )
}
