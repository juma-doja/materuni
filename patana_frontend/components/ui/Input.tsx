"use client";

import { InputHTMLAttributes, forwardRef, useState } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefix?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, prefix, icon, className = "", ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    const boxShadow = error
      ? "var(--glow-error)"
      : focused
      ? "var(--glow-cyan)"
      : "none";

    const borderColor = error
      ? "var(--border-error)"
      : focused
      ? "var(--border-cyan)"
      : "var(--border-base)";

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-text-2 tracking-wide">
            {label}
          </label>
        )}

        <div
          className="flex items-center rounded-2xl overflow-hidden transition-all duration-200"
          style={{
            background: "#111111",
            border: `1px solid ${borderColor}`,
            boxShadow,
          }}
        >
          {/* Left icon */}
          {icon && (
            <div className="pl-4 pr-2 flex-shrink-0 text-text-3">
              {icon}
            </div>
          )}

          {/* Prefix (e.g. +255) */}
          {prefix && (
            <span
              className="pl-4 pr-1.5 text-sm font-medium flex-shrink-0 select-none"
              style={{ color: focused ? "#00E5FF" : "rgba(240,240,245,0.35)" }}
            >
              {prefix}
            </span>
          )}

          <input
            ref={ref}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`
              w-full h-[52px] bg-transparent text-text-1 text-sm
              placeholder:text-text-4 outline-none transition-colors
              ${prefix ? "pl-1 pr-4" : icon ? "pl-2 pr-4" : "px-4"}
              ${className}
            `}
            style={{ caretColor: "#00E5FF" }}
            {...props}
          />
        </div>

        {error && (
          <p className="text-xs text-error leading-relaxed flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-error flex-shrink-0" />
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs text-text-4">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;