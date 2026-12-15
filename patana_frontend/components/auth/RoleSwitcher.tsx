"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  Home,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type RoleKey = "customer" | "landlord" | "technician" | "gigworker" | "admin";

const ROLES: Record<
  RoleKey,
  { label: string; Icon: typeof Search; colorClass: string }
> = {
  customer: { label: "Mteja", Icon: Search, colorClass: "text-blue-400" },
  technician: { label: "Fundi", Icon: Wrench, colorClass: "text-cyan" },
  landlord: { label: "Nyumba", Icon: Home, colorClass: "text-purple-400" },
  gigworker: { label: "Vibarua", Icon: Briefcase, colorClass: "text-green-400" },
  admin: { label: "Admin", Icon: ShieldCheck, colorClass: "text-error" },
};

export default function RoleSwitcher() {
  const { activeRole, verifiedRoles, switchRole } = useAuth();
  const [open, setOpen] = useState(false);

  const current = activeRole ? ROLES[activeRole as RoleKey] : null;
  const roleKeys = Object.keys(verifiedRoles) as RoleKey[];

  if (!current) return null;
  const { Icon: CurrIcon } = current;

  if (roleKeys.length <= 1) {
    return (
      <div
        className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
        style={{ background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.12)" }}
      >
        <CurrIcon className={`w-3.5 h-3.5 ${current.colorClass}`} />
        <span className="text-xs font-medium text-text-2">{current.label}</span>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 transition-all"
        style={{
          background: open ? "rgba(0,229,255,0.08)" : "rgba(0,229,255,0.04)",
          border: `1px solid ${open ? "var(--border-cyan)" : "var(--border-base)"}`,
        }}
      >
        <CurrIcon className={`w-3.5 h-3.5 ${current.colorClass}`} />
        <span className="text-xs font-medium text-text-2">{current.label}</span>
        <ChevronDown
          className={`w-3 h-3 text-text-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-full mt-2 z-50 rounded-2xl overflow-hidden min-w-48 shadow-2xl"
              style={{
                background: "#111111",
                border: "1px solid var(--border-base)",
              }}
            >
              {roleKeys.map((role) => {
                const cfg = ROLES[role];
                if (!cfg) return null;
                const { Icon, label, colorClass } = cfg;
                const isActive = role === activeRole;
                return (
                  <button
                    key={role}
                    onClick={async () => {
                      if (!isActive) await switchRole(role);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                      isActive ? "bg-cyan/6" : "hover:bg-surface-3"
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${colorClass}`} />
                    <span
                      className={`text-sm font-medium ${
                        isActive ? "text-text-1" : "text-text-2"
                      }`}
                    >
                      {label}
                    </span>
                    {isActive && (
                      <div
                        className="w-1.5 h-1.5 rounded-full ml-auto"
                        style={{ background: "#00E5FF" }}
                      />
                    )}
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}