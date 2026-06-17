"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  variant?: "light" | "dark";
  size?: "default" | "compact";
  className?: string;
}

export function CustomSelect({
  id: idProp,
  name,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  required,
  disabled,
  variant = "light",
  size = "default",
  className,
}: CustomSelectProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDark = variant === "dark";

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const triggerClass = cn(
    "w-full flex items-center justify-between gap-2 rounded-lg border text-left transition-all duration-200",
    "focus:outline-none focus:ring-2 focus:ring-gold-500/50",
    size === "compact" ? "px-3 py-3 text-sm" : "px-4 py-3.5 text-sm",
    isDark
      ? "bg-navy-800 border-navy-700 text-cream-50"
      : "bg-white border-cream-200 text-navy-900 shadow-sm",
    open && "ring-2 ring-gold-500/40 border-gold-500",
    disabled && "opacity-50 cursor-not-allowed",
    className
  );

  return (
    <div ref={containerRef} className="relative">
      {name && (
        <input type="hidden" name={name} value={value} required={required && !value} />
      )}
      <button
        type="button"
        id={id}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((o) => !o)}
        className={triggerClass}
      >
        <span className={cn(!selected && "text-navy-900/35", isDark && !selected && "text-cream-50/35")}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "shrink-0 text-muted transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className={cn(
            "absolute z-50 mt-1.5 w-full max-h-56 overflow-y-auto rounded-xl border shadow-xl shadow-navy-950/15 py-1.5",
            "animate-in fade-in slide-in-from-top-1 duration-150",
            isDark
              ? "bg-navy-900 border-navy-700"
              : "bg-white border-cream-200"
          )}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm text-left transition-colors",
                    isDark
                      ? "text-cream-50 hover:bg-cream-50/5"
                      : "text-navy-900 hover:bg-cream-50",
                    isSelected && (isDark ? "bg-gold-500/10 text-gold-400" : "bg-gold-500/10 text-gold-700")
                  )}
                >
                  <span>{option.label}</span>
                  {isSelected && <Check size={14} className="text-gold-500 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
