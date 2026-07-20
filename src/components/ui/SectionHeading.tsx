import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Props = {
  eyebrow: string
  heading: string
  subtext?: string
  align?: "left" | "center"
  dark?: boolean
  className?: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export function SectionHeading({ eyebrow, heading, subtext, align = "left", dark = false, className }: Props) {
  return (
    <div className={cn(align === "center" ? "text-center mx-auto" : "text-left", "max-w-2xl", className)}>
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        variants={fadeUp}
        className={cn("eyebrow mb-4", dark && "text-[#D9A78C]")}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
        variants={fadeUp}
        className={cn(
          "text-[28px] md:text-[40px] leading-[1.15] mb-4",
          dark ? "text-dark-text" : "text-primary-text"
        )}
      >
        {heading}
      </motion.h2>
      {subtext && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.4, 0, 0.2, 1] }}
          variants={fadeUp}
          className={cn(
            "text-[17px] md:text-[19px] leading-[1.6]",
            dark ? "text-dark-text/80" : "text-secondary-text"
          )}
        >
          {subtext}
        </motion.p>
      )}
    </div>
  )
}
