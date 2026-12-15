"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Logo from "@/components/ui/Logo";

const BG_URL = process.env.NEXT_PUBLIC_AUTH_BG || "";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <>
      {/* Responsive glass card style */}
      <style>{`
        @media (min-width: 640px) {
          .auth-glass {
            background: rgba(6, 6, 8, 0.91);
            backdrop-filter: blur(28px);
            -webkit-backdrop-filter: blur(28px);
            border: 1px solid rgba(0, 229, 255, 0.08);
            border-radius: 1.75rem;
            padding: 2.5rem;
          }
        }
      `}</style>

      <div className="min-h-screen relative overflow-x-hidden" style={{ background: "#000000" }}>
        {/* Desktop BG */}
        {BG_URL && (
          <div
            className="hidden sm:block absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${BG_URL})`,
              backgroundSize: "cover",
              backgroundPosition: "center 30%",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.92) 100%)",
              }}
            />
          </div>
        )}

        {/* Mobile bg glow */}
        <div
          className="sm:hidden absolute top-0 inset-x-0 h-[400px] z-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 130% 90% at 50% -15%, rgba(0,229,255,0.065) 0%, transparent 65%)",
          }}
        />

        {/* Z-10 wrapper */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {/* Header */}
          <header className="flex items-center gap-3 px-5 py-4 sm:px-10 sm:py-6 flex-shrink-0">
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => router.back()}
              className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors flex-shrink-0"
              style={{
                background: "rgba(240,240,245,0.05)",
                border: "1px solid rgba(240,240,245,0.08)",
              }}
            >
              <ArrowLeft className="w-4 h-4 text-text-2" />
            </motion.button>

            <div className="flex items-center gap-2">
              <Logo size={26} compact />
              <span className="font-black text-text-1 text-sm tracking-tight">
                PATANA
              </span>
            </div>
          </header>

          {/* Main body */}
          <div className="flex-1 flex items-center justify-center px-0 sm:px-8 py-6 sm:py-10">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-auto sm:min-w-[420px] sm:max-w-[460px]"
            >
              <div className="auth-glass px-5 pb-10 pt-2 sm:px-0 sm:pb-0 sm:pt-0">
                {children}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}