"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown, User } from "lucide-react";
import { AxiosError } from "axios";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { authAPI } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { ApiErrorResponse, AuthTokens } from "@/lib/types";

const REGIONS = [
  "Dar es Salaam", "Dodoma", "Mwanza", "Arusha", "Kilimanjaro",
  "Tanga", "Morogoro", "Pwani", "Lindi", "Mtwara", "Ruvuma",
  "Iringa", "Mbeya", "Singida", "Tabora", "Rukwa", "Kigoma",
  "Shinyanga", "Kagera", "Mara", "Manyara", "Geita", "Katavi",
  "Njombe", "Simiyu", "Songwe",
  "Kaskazini Unguja", "Kusini Unguja", "Mjini Magharibi",
  "Kaskazini Pemba", "Kusini Pemba",
];

type Lang = "sw" | "en";

export default function CompleteProfilePage() {
  const router = useRouter();
  const { login } = useAuth();

  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");
  const [region, setRegion] = useState("");
  const [lang, setLang] = useState<Lang>("sw");
  const [nameError, setNameError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const p = sessionStorage.getItem("patana_phone") || "";
    if (!p) { router.replace("/register"); return; }
    setPhone(p);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = fullName.trim();
    if (!name || name.length < 2) {
      setNameError("Jina linahitajika (angalau herufi 2)");
      return;
    }
    setNameError("");
    setSubmitError("");
    setIsLoading(true);

    try {
      const res = await authAPI.completeProfile({
        phone_number: phone,
        full_name: name,
        region: region || undefined,
        preferred_language: lang,
      });
      login(res.data as AuthTokens);
      sessionStorage.removeItem("patana_phone");
      sessionStorage.removeItem("patana_flow");
      router.push("/role-select");
    } catch (err) {
      const e = err as AxiosError<ApiErrorResponse>;
      setSubmitError(e.response?.data?.error || "Hitilafu imetokea. Jaribu tena.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05 }}
        className="mb-7 mt-2"
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: "rgba(0,229,255,0.07)",
            border: "1.5px solid rgba(0,229,255,0.18)",
            boxShadow: "var(--glow-cyan-xs)",
          }}
        >
          <User className="w-6 h-6 text-cyan" />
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
          Kuhusu Wewe
        </h1>
        <p className="text-sm text-text-2 leading-relaxed max-w-xs">
          Taarifa ndogo tu kukusaidia kupata huduma bora karibu nawe.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
      >
        {/* Name */}
        <Input
          label="Jina Lako Kamili"
          type="text"
          placeholder="Mfano: Juma Mwangi"
          value={fullName}
          onChange={(e) => {
            setNameError("");
            setFullName(e.target.value);
          }}
          error={nameError}
          autoFocus
          autoComplete="name"
        />

        {/* Region */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-2">
            Mkoa Wako{" "}
            <span className="text-text-4 font-normal">(hiari)</span>
          </label>
          <div className="relative">
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full h-[52px] rounded-2xl text-sm px-4 pr-10 outline-none appearance-none text-text-1 transition-all cursor-pointer"
              style={{
                background: "#111111",
                border: `1px solid ${region ? "var(--border-cyan)" : "var(--border-base)"}`,
              }}
            >
              <option value="">Chagua mkoa wako...</option>
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <ChevronDown
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-3 pointer-events-none"
            />
          </div>
        </div>

        {/* Language */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-2">
            Lugha Unayopendelea
          </label>
          <div className="flex gap-3">
            {(["sw", "en"] as Lang[]).map((l) => {
              const active = lang === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className="flex-1 h-[52px] rounded-2xl text-sm font-semibold transition-all"
                  style={{
                    background: active ? "var(--grad-cyan)" : "#111111",
                    color: active ? "#000" : "rgba(240,240,245,0.45)",
                    border: active
                      ? "1.5px solid transparent"
                      : "1px solid var(--border-base)",
                    boxShadow: active ? "var(--glow-cyan-xs)" : "none",
                  }}
                >
                  {l === "sw" ? "Kiswahili" : "English"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit error */}
        {submitError && (
          <div
            className="px-4 py-3 rounded-xl"
            style={{
              background: "rgba(255,68,85,0.07)",
              border: "1px solid rgba(255,68,85,0.2)",
            }}
          >
            <p className="text-sm text-error">{submitError}</p>
          </div>
        )}

        <Button
          type="submit"
          fullWidth
          size="lg"
          isLoading={isLoading}
          disabled={!fullName.trim()}
          className="mt-1"
        >
          Endelea
        </Button>
      </motion.form>
    </>
  );
}