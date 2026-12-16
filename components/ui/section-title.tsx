import { clsx } from "clsx";

interface SectionTitleProps {
  id: string;
  title: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  id,
  title,
  align = "left",
  className,
}: SectionTitleProps) {
  const initial = title.charAt(0);

  return (
    <h2
      id={id}
      className={clsx(
        "site-section-title",
        align === "center" && "text-center",
        className,
      )}
    >
      <span className="relative mr-0.5 inline-flex items-center">
        <span
          aria-hidden="true"
          className="absolute -left-[0.12em] top-[0.13em] size-[0.82em] rounded-full bg-gradient-to-br from-[#00E5FF] via-[#0066FF] to-[#D000FF] shadow-[0_0_24px_rgba(0,180,255,0.5)]"
        />
        <span className="relative z-10">{initial}</span>
      </span>
      {title.slice(1)}
    </h2>
  );
}
