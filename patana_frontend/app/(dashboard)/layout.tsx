"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Bookmark,
  Home,
  MessageSquare,
  Search,
  User,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import RoleSwitcher from "@/components/auth/RoleSwitcher";
import { useAuth } from "@/context/AuthContext";

const NAV = [
  { href: "/home", Icon: Home, label: "Nyumbani" },
  { href: "/search", Icon: Search, label: "Tafuta" },
  { href: "/messages", Icon: MessageSquare, label: "Ujumbe" },
  { href: "/saved", Icon: Bookmark, label: "Hifadhi" },
  { href: "/profile", Icon: User, label: "Mimi" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div
          className="w-8 h-8 rounded-full border-2 animate-spin"
          style={{
            borderColor: "rgba(0,229,255,0.15)",
            borderTopColor: "#00E5FF",
          }}
        />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* ── TOP BAR ── */}
      <header
        className="sticky top-0 z-30 flex items-center justify-between px-5 py-3.5 sm:px-8 flex-shrink-0"
        style={{
          background: "rgba(0,0,0,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <Logo size={30} compact />
          <span className="font-black text-text-1 text-sm tracking-tight">
            PATANA
          </span>
        </div>
        <RoleSwitcher />
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 overflow-y-auto pb-24 sm:pb-6">
        {/* Desktop sidebar placeholder (Phase 10 itaweka sidebar hapa) */}
        <div className="max-w-2xl sm:max-w-3xl lg:max-w-5xl mx-auto">
          {children}
        </div>
      </main>

      {/* ── BOTTOM NAV (mobile only) ── */}
      <nav
        className="fixed bottom-0 inset-x-0 z-30 sm:hidden"
        style={{
          background: "rgba(0,0,0,0.94)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-center justify-around px-2 py-1.5 max-w-md mx-auto">
          {NAV.map(({ href, Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative flex flex-col items-center gap-1 px-3 py-2 rounded-xl group min-w-[52px]"
              >
                <Icon
                  className="w-5 h-5 transition-colors"
                  style={{
                    color: active
                      ? "#00E5FF"
                      : "rgba(240,240,245,0.28)",
                  }}
                />
                <span
                  className="text-[10px] font-medium transition-colors"
                  style={{
                    color: active ? "#00E5FF" : "rgba(240,240,245,0.25)",
                  }}
                >
                  {label}
                </span>
                {/* Active dot */}
                {active && (
                  <span
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                    style={{ background: "#00E5FF" }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ── DESKTOP BOTTOM NAV ── */}
      <nav
        className="hidden sm:flex sticky bottom-0 z-30 items-center justify-center gap-1 px-6 py-3"
        style={{
          background: "rgba(0,0,0,0.88)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {NAV.map(({ href, Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm"
              style={{
                background: active ? "rgba(0,229,255,0.08)" : "transparent",
                color: active ? "#00E5FF" : "rgba(240,240,245,0.35)",
                border: active
                  ? "1px solid rgba(0,229,255,0.15)"
                  : "1px solid transparent",
              }}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}