"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Briefcase, Check, Home, Search, Wrench } from "lucide-react";
import Button from "@/components/ui/Button";

const ROLES = [
  {
    id: "customer",
    Icon: Search,
    title: "Ninatafuta Huduma",
    sub: "Tafuta fundi, nyumba, au msaada wa kazi",
    accentColor: "rgba(59,130,246,0.5)",
    accentBg: "rgba(59,130,246,0.07)",
    iconColor: "#3B82F6",
    required: true,
  },
  {
    id: "technician",
    Icon: Wrench,
    title: "Mimi ni Fundi",
    sub: "Umeme, mabomba, useremala, na zaidi",
    accentColor: "rgba(0,229,255,0.45)",
    accentBg: "rgba(0,229,255,0.06)",
    iconColor: "#00E5FF",
    required: false,
  },
  {
    id: "landlord",
    Icon: Home,
    title: "Nina Nyumba ya Kupangisha",
    sub: "Chapisha na upate wapangaji wa kuamini",
    accentColor: "rgba(168,85,247,0.45)",
    accentBg: "rgba(168,85,247,0.06)",
    iconColor: "#A855F7",
    required: false,
  },
  {
    id: "gigworker",
    Icon: Briefcase,
    title: "Natoa Kazi za Muda",
    sub: "Usafi, kubeba, kupika, na zaidi",
    accentColor: "rgba(34,197,94,0.45)",
    accentBg: "rgba(34,197,94,0.06)",
    iconColor: "#22C55E",
    required: false,
  },
] as const;

export default function RoleSelectPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>(["customer"]);

  const toggle = (id: string) => {
    if (id === "customer") return;
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  return (
    <>
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-8 mt-2"
      >
        <h1 className="text-[1.85rem] font-black text-text-1 leading-tight mb-2 sm:text-4xl">
          Unataka Kufanya Nini?
        </h1>
        <p className="text-sm text-text-2 leading-relaxed">
          Chagua inavyokufaa — unaweza kubadilisha wakati wowote.
        </p>
      </motion.div>

      {/* Role cards */}
      <div className="flex flex-col gap-3 mb-8">
        {ROLES.map(({ id, Icon, title, sub, accentColor, accentBg, iconColor, required }, i) => {
          const isOn = selected.includes(id);
          return (
            <motion.button
              key={id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1 + i * 0.065,
                duration: 0.42,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => toggle(id)}
              className="relative w-full text-left p-4 rounded-2xl transition-all duration-200"
              style={{
                background: isOn ? accentBg : "rgba(255,255,255,0.025)",
                border: `1.5px solid ${isOn ? accentColor : "rgba(255,255,255,0.07)"}`,
                boxShadow: isOn ? `0 0 18px ${accentColor.replace("0.45", "0.12")}` : "none",
              }}
            >
              <div className="flex items-center gap-4">
                {/* Icon container */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
                  style={{
                    background: isOn
                      ? `${accentColor.replace("0.45", "0.12")}`
                      : "rgba(255,255,255,0.04)",
                  }}
                >
                  <Icon
                    className="w-5 h-5 transition-colors"
                    style={{ color: isOn ? iconColor : "rgba(240,240,245,0.3)" }}
                  />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0 text-left">
                  <p
                    className="text-sm font-semibold transition-colors"
                    style={{ color: isOn ? "#F0F0F5" : "rgba(240,240,245,0.5)" }}
                  >
                    {title}
                  </p>
                  <p className="text-xs text-text-4 mt-0.5 truncate">{sub}</p>
                </div>

                {/* Checkmark */}
                <AnimatePresence mode="wait">
                  {isOn ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: isOn ? iconColor : "transparent",
                      }}
                    >
                      <Check className="w-3.5 h-3.5 text-bg font-bold" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="w-6 h-6 rounded-full border border-white/12 flex-shrink-0"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Required badge */}
              {required && (
                <span
                  className="absolute top-2.5 right-14 text-[9px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider"
                  style={{
                    color: "rgba(0,229,255,0.5)",
                    background: "rgba(0,229,255,0.06)",
                    border: "1px solid rgba(0,229,255,0.12)",
                  }}
                >
                  Default
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button fullWidth size="lg" onClick={() => router.push("/home")}>
          Anza Kutumia PATANA
          <ArrowRight className="w-4 h-4" />
        </Button>

        <p className="text-xs text-text-4 text-center mt-5 leading-relaxed">
          Roles za kutoa huduma zinahitaji uthibitisho wa NIDA kabla ya
          kuanza kutoa huduma kikamilifu.
        </p>
      </motion.div>
    </>
  );
}