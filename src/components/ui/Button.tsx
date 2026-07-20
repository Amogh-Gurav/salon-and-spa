import { motion } from "framer-motion"
import { type ButtonHTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary"
  size?: "md" | "lg"
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] tracking-[0.01em] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"

    const variants = {
      primary:
        "bg-accent text-[#FBF7F2] rounded-md hover:bg-accent-dark hover:shadow-md active:scale-[0.98]",
      secondary:
        "bg-transparent text-primary-text underline-offset-4 hover:text-accent group",
    }

    const sizes = {
      md: variant === "secondary" ? "px-0 py-2" : "px-6 py-3 rounded-md",
      lg: variant === "secondary" ? "px-0 py-2" : "px-8 py-4 rounded-md text-base",
    }

    return (
      <motion.button
        ref={ref}
        whileHover={variant === "primary" ? { scale: 1.02 } : undefined}
        whileTap={{ scale: 0.98 }}
        className={cn(base, variants[variant], sizes[size], className)}
        {...(props as any)}
      >
        {children}
        {variant === "secondary" && (
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        )}
      </motion.button>
    )
  }
)
Button.displayName = "Button"
