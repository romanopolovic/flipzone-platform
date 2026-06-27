import * as React from "react"
import { motion, HTMLMotionProps } from "motion/react"
import { cn } from "../../lib/utils"

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-white text-black hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]": variant === "primary",
            "bg-white/[0.05] text-white hover:bg-white/[0.1] backdrop-blur-md border border-white/[0.1]": variant === "secondary",
            "border border-white/[0.15] text-white hover:bg-white/[0.05]": variant === "outline",
            "text-white hover:bg-white/[0.08]": variant === "ghost",
            "liquid-glass hover:bg-white/[0.05]": variant === "glass",
            "h-9 px-5 text-sm": size === "sm",
            "h-12 px-8 text-sm": size === "md",
            "h-14 px-10 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
