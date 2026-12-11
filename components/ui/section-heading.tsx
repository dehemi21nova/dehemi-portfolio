
import { clsx } from "clsx";

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={clsx(
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      <div
        className={clsx(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span className="text-xs font-semibold text-[#32DFFF]">
          {number}
        </span>

        <span className="h-px w-8 bg-[#32DFFF]/70" />

        <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#32DFFF]">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl lg:text-5xl">
        {title}

        {highlight && (
          <>
            {" "}
            <span className="gradient-text">
              {highlight}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p
          className={clsx(
            "mt-4 max-w-2xl text-base leading-relaxed text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </header>
  );
}
