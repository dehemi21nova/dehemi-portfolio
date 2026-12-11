
import { Layers3 } from "lucide-react";
import { sections, type SectionId } from "@/data/sections";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";

interface SectionPlaceholderProps {
  id: SectionId;
}

export function SectionPlaceholder({
  id,
}: SectionPlaceholderProps) {
  const section = sections.find(
    (item) => item.id === id
  );

  if (!section) return null;

  return (
    <SectionWrapper id={id}>
      <SectionHeading
        number={section.number}
        eyebrow={section.shortTitle}
        title={section.title}
        description={section.description}
      />

      <div className="glass-panel rounded-2xl p-8 md:p-12">
        <div className="flex items-center gap-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <Layers3
              size={28}
              className="text-[#32DFFF]"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold">
              {section.title}
            </h3>

            <p className="mt-1 text-sm text-muted">
              Section development in progress.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-32 rounded-xl border border-white/10 bg-white/[0.02]"
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
