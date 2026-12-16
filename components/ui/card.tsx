import type { ComponentPropsWithoutRef, ElementType } from "react";
import { clsx } from "clsx";

export type CardVariant = "default" | "interactive" | "raised" | "flat";

export function cardClassName(
  variant: CardVariant = "default",
  className?: string,
) {
  return clsx(
    "ui-card",
    variant !== "default" && `ui-card--${variant}`,
    className,
  );
}

type CardProps<T extends ElementType = "div"> = {
  as?: T;
  variant?: CardVariant;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

export function Card<T extends ElementType = "div">({
  as,
  variant = "default",
  className,
  ...props
}: CardProps<T>) {
  const Component = as ?? "div";

  return (
    <Component
      className={cardClassName(variant, className)}
      {...props}
    />
  );
}