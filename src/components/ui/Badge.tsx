import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "outline" | "dark";
  className?: string;
}

export function Badge({ children, variant = "gold", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] rounded-full",
        variant === "gold" && "bg-gold-500/15 text-gold-600 border border-gold-500/30",
        variant === "outline" && "border border-cream-50/20 text-cream-50/80",
        variant === "dark" && "bg-navy-800 text-gold-400 border border-navy-700",
        className
      )}
    >
      {children}
    </span>
  );
}
