"use client";

import { motion, useReducedMotion } from "motion/react";

import { educationEntries } from "@/data/education";
import { SectionTitle } from "@/components/ui/section-title";
import { Card } from "@/components/ui/card";
import { motionTiming } from "@/components/ui/motion";

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion !== false;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="site-section"
    >
      <div className="site-container">
        <SectionTitle
          id="education-heading"
          title="Education"
          className="mb-7 sm:mb-8"
        />

        <ol
          aria-label="Education history"
          className="relative space-y-2.5 before:absolute before:left-[8px] before:top-5 before:bottom-5 before:w-px before:bg-gradient-to-b before:from-[var(--site-accent-blue)] before:via-[var(--site-accent-indigo)] before:to-[var(--site-accent-purple)] before:shadow-[var(--site-shadow-accent)] md:space-y-3 before:md:left-[9px]"
        >
          {educationEntries.map((entry, index) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: reduceMotion ? 0 : motionTiming.entry,
                delay: reduceMotion ? 0 : Math.min(index * 0.055, 0.25),
                ease: "easeOut",
              }}
              className="relative pl-8 md:pl-12"
            >
              <Card as="article" variant="interactive" className="overflow-hidden p-0">
                <div className="ui-card__content grid grid-cols-1 gap-3 p-3.5 sm:p-4 md:grid-cols-[minmax(0,0.4fr)_1px_minmax(0,0.6fr)] md:items-center md:gap-4 lg:gap-6 lg:p-[18px]">
                  <div className="min-w-0">
                    <h3 className="relative text-base font-bold leading-snug text-foreground sm:text-lg">
                      <span
                        aria-hidden="true"
                        className="site-timeline-node absolute -left-[46px] top-1/2 size-[18px] -translate-y-1/2 rounded-full border-[3px] border-white md:-left-[67px] md:size-5"
                      />
                      {entry.qualification}
                    </h3>
                    <p className="mt-1 break-words text-sm italic leading-snug text-secondary sm:text-[15px]">
                      {entry.institution}
                    </p>
                    {entry.period && (
                      <p className="mt-1 text-sm leading-snug text-muted">
                        {entry.period}
                      </p>
                    )}
                  </div>

                  <div
                    aria-hidden="true"
                    className="site-divider h-px w-full md:h-12 md:w-px md:justify-self-center"
                  />

                  <p className="min-w-0 text-sm leading-relaxed text-secondary sm:text-[15px] md:pl-1">
                    {entry.description}
                  </p>
                </div>
              </Card>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default EducationSection;
