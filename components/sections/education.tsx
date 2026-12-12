"use client";

import { motion, useReducedMotion } from "motion/react";

import { educationEntries } from "@/data/education";

export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion !== false;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#030B1C]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 8% 52%, rgba(0, 91, 255, 0.11), transparent 34%), radial-gradient(ellipse at 95% 48%, rgba(124, 58, 237, 0.1), transparent 36%), linear-gradient(180deg, #030B1C 0%, #080C19 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-48 top-[30%] h-[360px] w-[360px] rounded-full bg-[#0066FF]/10 blur-[140px]" />
        <div className="absolute -right-52 top-[32%] h-[380px] w-[380px] rounded-full bg-[#A855F7]/10 blur-[145px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-12 sm:px-8 md:px-10 md:py-14 lg:px-14 lg:py-16">
        <h2
          id="education-heading"
          className="mb-7 text-[2.6rem] font-bold leading-tight tracking-tight text-white sm:mb-8 sm:text-5xl lg:text-[3.25rem]"
        >
          <span className="relative mr-0.5 inline-flex items-center">
            <span
              aria-hidden="true"
              className="absolute -left-[0.12em] top-[0.13em] size-[0.82em] rounded-full bg-gradient-to-br from-[#00E5FF] via-[#0066FF] to-[#D000FF] shadow-[0_0_24px_rgba(0,180,255,0.5)]"
            />
            <span className="relative z-10">E</span>
          </span>
          ducation
        </h2>

        <ol
          aria-label="Education history"
          className="relative space-y-2.5 before:absolute before:left-[8px] before:top-5 before:bottom-5 before:w-px before:bg-gradient-to-b before:from-[#38BDF8] before:via-[#3B82F6] before:to-[#A855F7] before:shadow-[0_0_8px_rgba(59,130,246,0.45)] md:space-y-3 before:md:left-[9px]"
        >
          {educationEntries.map((entry, index) => (
            <motion.li
              key={entry.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion ? 0 : Math.min(index * 0.055, 0.25),
                ease: "easeOut",
              }}
              className="relative pl-8 md:pl-12"
            >
              <article className="group rounded-2xl bg-gradient-to-r from-[#0B73C8] via-[#384BE2] to-[#9236C5] p-px shadow-[0_5px_18px_rgba(0,0,0,0.16)] transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.14)]">
                <div className="grid grid-cols-1 gap-3 rounded-[15px] bg-gradient-to-r from-[#09111F] via-[#0B1020] to-[#140F24] p-3.5 sm:p-4 md:grid-cols-[minmax(0,0.4fr)_1px_minmax(0,0.6fr)] md:items-center md:gap-4 lg:gap-6 lg:p-[18px]">
                  <div className="min-w-0">
                    <h3 className="relative text-base font-bold leading-snug text-white sm:text-lg">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[46px] top-1/2 size-[18px] -translate-y-1/2 rounded-full border-[3px] border-white bg-[#4CA8FF] shadow-[0_0_9px_2px_rgba(56,189,248,0.75)] md:-left-[67px] md:size-5"
                      />
                      {entry.qualification}
                    </h3>
                    <p className="mt-1 break-words text-sm italic leading-snug text-[#CBD5E1] sm:text-[15px]">
                      {entry.institution}
                    </p>
                    {entry.period && (
                      <p className="mt-1 text-sm leading-snug text-[#CBD5E1]">
                        {entry.period}
                      </p>
                    )}
                  </div>

                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-gradient-to-r from-[#3B82F6] to-[#A855F7] md:h-12 md:w-px md:justify-self-center"
                  />

                  <p className="min-w-0 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px] md:pl-1">
                    {entry.description}
                  </p>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default EducationSection;
