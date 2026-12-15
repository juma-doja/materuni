"use client";

import { motion } from "framer-motion";

interface LogoProps {
  size?: number;
  /** true = inaonyesha animated cyan glow (kwa login/register/hero) */
  glow?: boolean;
  /** true = inaonyesha herufi tu (navbar compact) */
  compact?: boolean;
}

export default function Logo({ size = 40, glow = false, compact = false }: LogoProps) {
  const fontSize = Math.round(size * 0.48);

  if (compact) {
    return (
      <div
        className="bg-cyan flex items-center justify-center font-black text-bg select-none flex-shrink-0 rounded-[26%]"
        style={{ width: size, height: size, fontSize }}
      >
        P
      </div>
    );
  }

  return (
    <motion.div
      animate={
        glow
          ? {
              boxShadow: [
                "0 0 25px rgba(0,229,255,0.35), 0 0 50px rgba(0,229,255,0.12)",
                "0 0 45px rgba(0,229,255,0.55), 0 0 90px rgba(0,229,255,0.22)",
                "0 0 25px rgba(0,229,255,0.35), 0 0 50px rgba(0,229,255,0.12)",
              ],
            }
          : {}
      }
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      className="flex items-center justify-center font-black text-bg select-none flex-shrink-0 rounded-[26%]"
      style={{
        width: size,
        height: size,
        fontSize,
        background: "var(--grad-cyan)",
        boxShadow: glow ? undefined : "none",
      }}
    >
      P
    </motion.div>
  );
}