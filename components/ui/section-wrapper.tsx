
import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { SectionId } from "@/data/sections";

interface SectionWrapperProps {
  id: SectionId;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function SectionWrapper({
  id,
  children,
  className,
  containerClassName,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative isolate scroll-mt-28",
        "py-16 md:py-24 lg:py-28",
        className
      )}
    >
      <div
        className={clsx(
          "mx-auto w-full max-w-7xl",
          "px-5 sm:px-8 lg:px-12",
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
