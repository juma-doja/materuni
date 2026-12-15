"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { AxiosError } from "axios";
import Button from "@/components/ui/Button";
import OTPInput from "@/components/ui/OTPInput";
import { authAPI } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { ApiErrorResponse, AuthTokens } from "@/lib/types";

export default function VerifyOTPPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [phone, setPhone] = useState("");
  const [flow, setFlow] = useState("register");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    const p = sessionStorage.getItem("patana_phone") || "";
    const f = sessionStorage.getItem("patana_flow") || "register";
    if (!p) { router.replace("/register"); return; }
    setPhone(p);
    setFlow(f);
  }, [router]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleVerify = useCallback(
    async (code: string) => {
      if (code.length < 4 || !phone) return;
      setError("");
      setIsLoading(true);

      try {
        const res = await authAPI.verifyOTP(phone, code);
        const data = res.data;

        if (data.profile_required) {
          setSuccess(true);
          setTimeout(() => router.push("/complete-profile"), 400);
        } else {
          setSuccess(true);
          login(data as AuthTokens);
          sessionStorage.removeItem("patana_phone");
          sessionStorage.removeItem("patana_flow");
          setTimeout(() => router.push("/home"), 400);
        }
      } catch (err) {
        const e = err as AxiosError<ApiErrorResponse>;
        setError(e.response?.data?.error || "Msimbo si sahihi. Jaribu tena.");
        setOtp("");
      } finally {
        setIsLoading(false);
      }
    },
    [phone, router, login]
  );

  // Auto-verify on 4 digits
  useEffect(() => {
    if (otp.length === 4 && !isLoading) handleVerify(otp);
  }, [otp, handleVerify, isLoading]);

  const handleResend = async () => {
    setIsResending(true);
    setError("");
    try {
      if (flow === "login") await authAPI.loginRequest(phone);
      else await authAPI.register(phone);
      setCountdown(60);
      setOtp("");
    } catch {
      setError("Imeshindwa kutuma tena. Jaribu baadaye.");
    } finally {
      setIsResending(false);
    }
  };

  // Mask phone for display: +255 7** *** 678
  const maskedPhone = phone
    ? `+255 ${phone.slice(4, 6)}* *** ${phone.slice(-3)}`
    : "";

  return (
    <>
      {/* Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: 1,
          scale: success ? 1.08 : 1,
        }}
        transition={{ delay: 0.05 }}
        className="mb-7 mt-2"
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: success
              ? "rgba(0,255,136,0.1)"
              : "rgba(0,229,255,0.08)",
            border: `1.5px solid ${success ? "rgba(0,255,136,0.3)" : "rgba(0,229,255,0.2)"}`,
            boxShadow: success
              ? "0 0 20px rgba(0,255,136,0.2)"
              : "var(--glow-cyan-xs)",
            transition: "all 0.3s ease",
          }}
        >
          <Sparkles
            className="w-6 h-6"
            style={{ color: success ? "#00FF88" : "#00E5FF" }}
          />
        </div>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h1 className="text-[1.85rem] font-black text-text-1 leading-tight mb-2 sm:text-4xl">
          Weka Msimbo
        </h1>
        <p className="text-sm text-text-2 leading-relaxed">
          Tumekutumia msimbo wa tarakimu 4 kwa{" "}
          <span className="font-semibold" style={{ color: "#00E5FF" }}>
            {maskedPhone}
          </span>
        </p>
      </motion.div>

      {/* OTP + Actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex flex-col items-center gap-6"
      >
        <OTPInput
          value={otp}
          onChange={(v) => { setError(""); setOtp(v); }}
          error={!!error}
          disabled={isLoading || success}
        />

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              key="err"
              initial={{ opacity: 0, y: -6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl w-full"
              style={{
                background: "rgba(255,68,85,0.07)",
                border: "1px solid rgba(255,68,85,0.2)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-error flex-shrink-0" />
              <p className="text-sm text-error">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          fullWidth
          size="lg"
          isLoading={isLoading}
          disabled={otp.length < 4 || success}
          onClick={() => handleVerify(otp)}
        >
          {success ? "✓ Imethibitishwa" : "Thibitisha"}
        </Button>

        {/* Resend */}
        <div className="text-center">
          {countdown > 0 ? (
            <p className="text-sm text-text-3">
              Tuma tena kwa sekunde{" "}
              <span
                className="font-black tabular-nums"
                style={{ color: "#00E5FF" }}
              >
                {countdown}
              </span>
            </p>
          ) : (
            <button
              onClick={handleResend}
              disabled={isResending}
              className="flex items-center gap-2 text-sm text-text-3 hover:text-cyan transition-colors mx-auto"
            >
              <RotateCcw
                className={`w-3.5 h-3.5 ${isResending ? "animate-spin" : ""}`}
              />
              {isResending ? "Inatuma..." : "Tuma msimbo tena"}
            </button>
          )}
        </div>
      </motion.div>
    </>
  );
}