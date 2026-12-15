"use client";

import { ClipboardEvent, KeyboardEvent, useRef, useState } from "react";

interface OTPInputProps {
  value: string;
  onChange: (val: string) => void;
  length?: number;
  error?: boolean;
  disabled?: boolean;
}

export default function OTPInput({
  value,
  onChange,
  length = 4,
  error = false,
  disabled = false,
}: OTPInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  const chars = value
    .split("")
    .concat(Array(length).fill(""))
    .slice(0, length);

  const handleChange = (index: number, char: string) => {
    if (!/^\d*$/.test(char)) return;
    const next = [...chars];
    next[index] = char.slice(-1);
    onChange(next.join(""));
    if (char && index < length - 1) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!chars[index] && index > 0) {
        refs.current[index - 1]?.focus();
      } else {
        const next = [...chars];
        next[index] = "";
        onChange(next.join(""));
      }
    }
    if (e.key === "ArrowLeft" && index > 0) refs.current[index - 1]?.focus();
    if (e.key === "ArrowRight" && index < length - 1) refs.current[index + 1]?.focus();
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    onChange(pasted);
    const next = Math.min(pasted.length, length - 1);
    refs.current[next]?.focus();
  };

  return (
    <div className="flex gap-3 justify-center">
      {chars.map((char, i) => {
        const isFocused = focusedIdx === i;
        const hasFilled = !!char;

        const boxShadow = error
          ? "var(--glow-error)"
          : isFocused
          ? "var(--glow-cyan)"
          : "none";

        const borderColor = error
          ? "var(--border-error)"
          : hasFilled
          ? "var(--border-cyan)"
          : isFocused
          ? "var(--border-cyan-h)"
          : "var(--border-base)";

        return (
          <div
            key={i}
            className="rounded-2xl overflow-hidden transition-all duration-200"
            style={{
              background: hasFilled ? "rgba(0,229,255,0.04)" : "#111111",
              border: `1.5px solid ${borderColor}`,
              boxShadow,
              transform: hasFilled && !error ? "scale(1.04)" : "scale(1)",
              transition: "all 0.18s ease",
            }}
          >
            <input
              ref={(el) => { refs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={char}
              disabled={disabled}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              onFocus={() => { setFocusedIdx(i); refs.current[i]?.select(); }}
              onBlur={() => setFocusedIdx(null)}
              className="w-16 h-16 text-cyan text-2xl font-black text-center bg-transparent outline-none disabled:opacity-40"
              style={{ caretColor: "#00E5FF" }}
            />
          </div>
        );
      })}
    </div>
  );
}