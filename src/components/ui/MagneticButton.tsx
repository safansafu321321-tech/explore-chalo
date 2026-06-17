"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  className?: string;
}

const variants = {
  primary:
    "bg-gold-500 text-navy-900 hover:bg-gold-400 border border-gold-500",
  secondary:
    "bg-transparent text-cream-50 border border-cream-50/30 hover:border-gold-500 hover:text-gold-400",
  ghost:
    "bg-transparent text-navy-900 border border-navy-900/20 hover:border-gold-500 hover:text-gold-600",
  whatsapp:
    "bg-[#25D366] text-white border border-[#25D366] hover:bg-[#20bd5a]",
};

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm tracking-wide",
  lg: "px-9 py-4 text-base tracking-wide",
};

export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  magnetic = true,
  className,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  useEffect(() => {
    if (!magnetic || !ref.current) return;

    const el = ref.current;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set((e.clientX - centerX) * 0.25);
      y.set((e.clientY - centerY) * 0.25);
    };
    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [magnetic, x, y]);

  return (
    <motion.button
      ref={ref}
      style={magnetic ? { x: springX, y: springY } : undefined}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-medium uppercase tracking-[0.15em] transition-colors duration-300 rounded-full overflow-hidden group",
        variants[variant],
        sizes[size],
        className
      )}
      {...(props as object)}
    >
      <span className="relative z-10">{children}</span>
      {variant === "primary" && (
        <span className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
    </motion.button>
  );
}
