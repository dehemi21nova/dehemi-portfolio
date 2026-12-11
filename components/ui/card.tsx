
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div">;

export function Card({
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "premium-card p-6 md:p-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
