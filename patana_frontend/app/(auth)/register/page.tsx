"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AxiosError } from "axios";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { authAPI } from "@/lib/api";
import { ApiErrorResponse } from "@/lib/types";

export default function RegisterPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const digits = phone.replace(/\D/g, "");
  const canSubmit = digits.replace(/^0/, "").length >= 9;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setError("");
    setIsLoading(true);

    const fullPhone = `+255${digits.replace(/^0/, "")}`;

    try {
      await authAPI.register(fullPhone);
      sessionStorage.setItem("patana_phone", fullPhone);
      sessionStorage.setItem("patana_flow", "register");
      router.push("/verify-otp");
    } catch (err) {
      const e = err as AxiosError<ApiErrorResponse>;
      setError(e.response?.data?.error || "Hitilafu imetokea. Jaribu tena.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Logo with glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05, duration: 0.45 }}
        className="mb-7 mt-2"
      >
        <Logo size={58} glow />
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
        className="mb-8"
      >
        <h1 className="text-[1.85rem] font-black text-text-1 leading-tight mb-2 sm:text-4xl">
          Karibu PATANA
        </h1>
        <p className="text-sm text-text-2 leading-relaxed max-w-xs">
          Weka namba yako ya simu ya Tanzania ili tuanze safari yako.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.45 }}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
      >
        <Input
          label="Namba ya Simu"
          type="tel"
          inputMode="tel"
          placeholder="712 345 678"
          prefix="+255"
          value={phone}
          onChange={(e) => {
            setError("");
            setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
          }}
          error={error}
          hint="Mfano: 0712 345 678"
          autoFocus
          autoComplete="tel"
        />

        <Button
          type="submit"
          fullWidth
          size="lg"
          isLoading={isLoading}
          disabled={!canSubmit}
          className="mt-1"
        >
          Pata Msimbo wa Uthibitisho
        </Button>
      </motion.form>

      {/* Login link */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-sm text-text-3 text-center mt-7"
      >
        Una akaunti tayari?{" "}
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="font-semibold transition-colors"
          style={{ color: "#00E5FF" }}
        >
          Ingia hapa
        </button>
      </motion.p>

      {/* Terms */}
      <p className="text-xs text-text-4 text-center mt-auto pt-8 leading-relaxed">
        Kwa kusajili unakubali{" "}
        <span className="text-text-3 underline underline-offset-2 cursor-pointer hover:text-cyan transition-colors">
          Masharti ya Matumizi
        </span>{" "}
        na{" "}
        <span className="text-text-3 underline underline-offset-2 cursor-pointer hover:text-cyan transition-colors">
          Sera ya Faragha
        </span>{" "}
        ya PATANA.
      </p>
    </>
  );
}