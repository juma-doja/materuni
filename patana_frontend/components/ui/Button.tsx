"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  fullWidth?: boolean;
  children?: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  children,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;

  const base =
    "relative inline-flex items-center justify-center gap-2.5 font-semibold rounded-2xl transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed select-none outline-none";

  const variants = {
    primary: `
      text-bg font-bold tracking-wide
      hover:opacity-90 active:opacity-80 active:scale-[0.985]
    `,
    secondary: `
      bg-transparent border text-cyan font-semibold
      hover:bg-cyan/5 active:bg-cyan/8 active:scale-[0.985]
    `,
    ghost: `
      bg-transparent text-text-2 hover:text-text-1 hover:bg-surface-3 active:scale-[0.985]
    `,
    danger: `
      bg-transparent border border-error/40 text-error font-semibold
      hover:bg-error/5 active:scale-[0.985]
    `,
  };

  const sizes = {
    sm: "h-9 px-4 text-xs",
    md: "h-11 px-5 text-sm",
    lg: "h-[52px] px-7 text-[15px]",
  };

  const variantStyle =
    variant === "primary"
      ? { background: "var(--grad-cyan)" }
      : variant === "secondary"
      ? { borderColor: "var(--border-cyan)" }
      : {};

  return (
    <motion.button
      whileHover={!isDisabled ? { scale: 1.012 } : {}}
      whileTap={!isDisabled ? { scale: 0.978 } : {}}
      transition={{ duration: 0.1 }}
      disabled={isDisabled}
      style={variantStyle}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {isLoading && (
        <Loader2
          className="w-4 h-4 animate-spin absolute"
          style={{ color: variant === "primary" ? "#000" : "#00E5FF" }}
        />
      )}
      <span
        className={isLoading ? "opacity-0" : "flex items-center gap-2.5"}
      >
        {children}
      </span>
    </motion.button>
  );
}