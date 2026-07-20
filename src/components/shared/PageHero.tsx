import { motion } from "framer-motion"
import { Link } from "@/lib/router"
import { ChevronRight } from "lucide-react"
import { Container } from "@/components/ui/Container"

type Props = {
  eyebrow: string
  title: string
  subtext: string
  image: string
  imageAlt: string
  breadcrumbLabel: string
  dark?: boolean
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

export function PageHero({ eyebrow, title, subtext, image, imageAlt, breadcrumbLabel, dark = true }: Props) {
  return (
    <section className="relative min-h-[64vh] md:min-h-[72vh] flex items-end pt-20 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div
          className={
            dark
              ? "absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15"
              : "absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-white/10"
          }
        />
      </div>

      <Container className="relative z-10 pb-16 md:pb-20">
        <motion.nav
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          aria-label="Breadcrumb"
          className={`flex items-center gap-1.5 text-[13px] mb-6 ${dark ? "text-dark-text/70" : "text-secondary-text"}`}
        >
          <Link to="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <ChevronRight size={13} className="opacity-60" />
          <span className={dark ? "text-dark-text/95" : "text-primary-text"}>{breadcrumbLabel}</span>
        </motion.nav>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.08 }}
          className={`eyebrow mb-5 ${dark ? "text-[#F0C9B0]" : ""}`}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.16 }}
          className={`font-serif text-[36px] md:text-[54px] lg:text-[60px] leading-[1.08] tracking-[-0.02em] max-w-3xl mb-5 ${
            dark ? "text-dark-text" : "text-primary-text"
          }`}
        >
          {title}
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.55, delay: 0.24 }}
          className={`text-[17px] md:text-[19px] leading-[1.6] max-w-xl ${
            dark ? "text-dark-text/85" : "text-secondary-text"
          }`}
        >
          {subtext}
        </motion.p>
      </Container>
    </section>
  )
}
