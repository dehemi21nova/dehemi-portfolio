
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-[image:var(--gradient-button)] text-white shadow-[0_0_25px_#2454ff33] hover:brightness-110",

  secondary:
    "border border-border bg-surface text-foreground hover:border-primary",

  ghost:
    "bg-transparent text-muted hover:text-foreground",
};

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "rounded-[10px] px-6 py-3",
        "text-sm font-medium",
        "transition-all duration-300",
        "hover:-translate-y-0.5",
        "active:scale-95",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
