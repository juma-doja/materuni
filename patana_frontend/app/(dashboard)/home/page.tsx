"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Home,
  MapPin,
  Sparkles,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const SERVICES = [
  {
    Icon: Wrench,
    label: "Mafundi",
    sub: "Umeme · Bomba · Useremala",
    iconColor: "#00E5FF",
    accentBg: "rgba(0,229,255,0.06)",
    accentBorder: "rgba(0,229,255,0.14)",
    badge: "Inakuja",
  },
  {
    Icon: Home,
    label: "Nyumba",
    sub: "Kodi · Kupangisha · Kutafuta",
    iconColor: "#A855F7",
    accentBg: "rgba(168,85,247,0.06)",
    accentBorder: "rgba(168,85,247,0.14)",
    badge: "Inakuja",
  },
  {
    Icon: Briefcase,
    label: "Vibarua",
    sub: "Kazi za muda · Matukio",
    iconColor: "#22C55E",
    accentBg: "rgba(34,197,94,0.06)",
    accentBorder: "rgba(34,197,94,0.14)",
    badge: "Inakuja",
  },
];

const STATS = [
  { value: "0", label: "Bookings", Icon: TrendingUp },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 5)  return "Karibu";
  if (h < 12) return "Habari za asubuhi";
  if (h < 17) return "Habari za mchana";
  if (h < 21) return "Habari za jioni";
  return "Habari za usiku";
}

export default function HomePage() {
  const { user, activeRole } = useAuth();

  // Get display name from phone
  const displayPhone = user?.phone_number?.replace("+255", "0") || "";

  return (
    <div className="px-5 pt-6 pb-4 sm:px-6 sm:pt-8">
      {/* ── GREETING ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48 }}
        className="mb-7"
      >
        <p className="text-sm text-text-3 mb-1.5 font-medium">
          {greeting()} 👋
        </p>
        <h1 className="text-2xl font-black text-text-1 sm:text-3xl">
          {displayPhone ? `Karibu, ${displayPhone}` : "Karibu PATANA!"}
        </h1>
        <div className="flex items-center gap-1.5 mt-1.5">
          <MapPin className="w-3 h-3 text-cyan opacity-60" />
          <span className="text-xs text-text-4">Tanzania · Huduma Karibu Nawe</span>
        </div>
      </motion.div>

      {/* ── AI SEARCH BAR ── */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.48 }}
        className="mb-8"
      >
        <button
          className="w-full flex items-center gap-3 h-14 px-4 rounded-2xl text-left transition-all group"
          style={{
            background: "rgba(0,229,255,0.04)",
            border: "1px solid rgba(0,229,255,0.12)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,229,255,0.07)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,229,255,0.22)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,229,255,0.04)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(0,229,255,0.12)";
          }}
        >
          <Sparkles
            className="w-4 h-4 flex-shrink-0 transition-colors"
            style={{ color: "rgba(0,229,255,0.45)" }}
          />
          <span className="text-sm text-text-4 truncate">
            &ldquo;Natafuta fundi wa umeme karibu na Kinondoni...&rdquo;
          </span>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-lg ml-auto flex-shrink-0"
            style={{
              background: "rgba(0,229,255,0.08)",
              color: "rgba(0,229,255,0.6)",
              border: "1px solid rgba(0,229,255,0.12)",
            }}
          >
            AI
          </span>
        </button>
      </motion.div>

      {/* ── SERVICES ── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.14, duration: 0.48 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[10px] font-bold text-text-4 uppercase tracking-widest">
            Huduma
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {SERVICES.map(
            ({ Icon, label, sub, iconColor, accentBg, accentBorder, badge }, i) => (
              <motion.button
                key={label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18 + i * 0.055, duration: 0.38 }}
                className="w-full flex items-center gap-4 p-4 rounded-2xl text-left transition-all"
                style={{
                  background: accentBg,
                  border: `1px solid ${accentBorder}`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1.1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1)";
                }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${accentBg.replace("0.06", "0.12")}` }}
                >
                  <Icon className="w-5 h-5" style={{ color: iconColor }} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-text-1">{label}</p>
                  <p className="text-xs text-text-3 mt-0.5 truncate">{sub}</p>
                </div>

                {/* Badge */}
                <span
                  className="text-[10px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    color: "rgba(240,240,245,0.25)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {badge}
                </span>
              </motion.button>
            )
          )}
        </div>
      </motion.section>

      {/* ── ROLE-SPECIFIC NOTICE ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="rounded-2xl p-5 text-center"
        style={{
          background: "rgba(0,229,255,0.03)",
          border: "1px solid rgba(0,229,255,0.08)",
        }}
      >
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-3"
          style={{ background: "rgba(0,229,255,0.08)" }}
        >
          <Sparkles className="w-4 h-4 text-cyan" />
        </div>
        <p className="text-sm font-semibold text-text-1 mb-1">
          PATANA inakuja hivi karibuni!
        </p>
        <p className="text-xs text-text-3 leading-relaxed max-w-[240px] mx-auto">
          Tunamaliza kujenga. Huduma zote zitapatikana hivi karibuni kwenye eneo lako.
        </p>
      </motion.div>
    </div>
  );
}