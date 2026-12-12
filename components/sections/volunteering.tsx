"use client";

import { useEffect, useState, type FocusEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  volunteeringExperiences,
  type VolunteeringExperience,
} from "@/data/volunteering";

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 52,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -52,
  }),
};

function VolunteeringCard({
  experience,
}: {
  experience: VolunteeringExperience;
}) {
  return (
    <article className="group rounded-2xl bg-gradient-to-r from-[#0B73C8] via-[#384BE2] to-[#9236C5] p-px shadow-[0_5px_18px_rgba(0,0,0,0.16)] transition-shadow duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.14)]">
      <div className="grid grid-cols-1 gap-4 rounded-[15px] bg-gradient-to-r from-[#09111F] via-[#0B1020] to-[#140F24] p-5 sm:p-6 md:grid-cols-[minmax(0,0.32fr)_1px_minmax(0,0.68fr)] md:gap-5 lg:gap-7 lg:p-7">
        <div className="min-w-0 md:py-1">
          <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
            {experience.role}
          </h3>
          <p className="mt-3 break-words text-base italic leading-relaxed text-[#CBD5E1] sm:text-lg">
            {experience.organization}
          </p>
          <p className="mt-1 break-words text-sm leading-relaxed text-[#AEBBD0] sm:text-[15px]">
            {experience.university}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            {experience.period}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-[#3B82F6] to-[#A855F7] md:h-full md:min-h-32 md:w-px md:justify-self-center"
        />

        <div className="min-w-0 md:py-1 md:pl-1">
          <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">
            {experience.heading}
          </h3>
          <div className="mt-3 space-y-3">
            {experience.description.map((paragraph, index) => (
              <p
                key={`${experience.id}-description-${index}`}
                className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base sm:leading-[1.7]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {experience.projects && experience.projects.length > 0 && (
            <div className="mt-5">
              <h4 className="text-base font-bold text-white sm:text-lg">
                Key Projects &amp; Initiatives
              </h4>
              <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {experience.projects.map((project) => (
                  <li
                    key={project}
                    className="relative min-w-0 break-words pl-4 text-sm leading-relaxed text-[#CBD5E1] before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:-translate-y-1/2 before:rounded-full before:bg-[#A855F7] sm:text-[15px]"
                  >
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function VolunteeringSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion !== false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const hasMultipleSlides = volunteeringExperiences.length > 1;
  const isPlaying = hasMultipleSlides
    && prefersReducedMotion === false;
  const activeExperience = volunteeringExperiences[activeIndex];

  useEffect(() => {
    if (!isPlaying || isHovered || hasFocus || !hasMultipleSlides) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % volunteeringExperiences.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [hasFocus, hasMultipleSlides, isHovered, isPlaying]);

  if (volunteeringExperiences.length === 0) return null;

  const showExperience = (index: number, nextDirection: number) => {
    setDirection(nextDirection);
    setActiveIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultipleSlides) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showExperience(
        (activeIndex + 1) % volunteeringExperiences.length,
        1,
      );
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showExperience(
        (activeIndex - 1 + volunteeringExperiences.length)
          % volunteeringExperiences.length,
        -1,
      );
    }
  };

  const handleDragEnd = (offsetX: number) => {
    if (offsetX < -48) {
      showExperience(
        (activeIndex + 1) % volunteeringExperiences.length,
        1,
      );
    } else if (offsetX > 48) {
      showExperience(
        (activeIndex - 1 + volunteeringExperiences.length)
          % volunteeringExperiences.length,
        -1,
      );
    }
  };

  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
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
          id="volunteering-heading"
          className="mb-7 text-[2.4rem] font-bold leading-tight tracking-tight text-white sm:mb-8 sm:text-5xl lg:text-[3.25rem]"
        >
          <span className="relative mr-0.5 inline-flex items-center">
            <span
              aria-hidden="true"
              className="absolute -left-[0.12em] top-[0.13em] size-[0.82em] rounded-full bg-gradient-to-br from-[#00E5FF] via-[#0066FF] to-[#D000FF] shadow-[0_0_24px_rgba(0,180,255,0.5)]"
            />
            <span className="relative z-10">V</span>
          </span>
          olunteering &amp; Community Work
        </h2>

        <div
          className="space-y-5"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Volunteering experiences"
            tabIndex={0}
            onFocusCapture={() => setHasFocus(true)}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget;
              if (
                !(nextTarget instanceof Node)
                || !event.currentTarget.contains(nextTarget)
              ) {
                setHasFocus(false);
              }
            }}
            onKeyDown={handleKeyDown}
            className="grid min-w-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
          >
            {volunteeringExperiences.map((experience) => (
              <div
                key={`measure-${experience.id}`}
                aria-hidden="true"
                className="invisible pointer-events-none [grid-area:1/1]"
              >
                <VolunteeringCard experience={experience} />
              </div>
            ))}

            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={activeExperience.id}
                custom={direction}
                variants={slideVariants}
                initial={reduceMotion ? false : "enter"}
                animate="center"
                exit="exit"
                transition={{
                  duration: reduceMotion ? 0 : 0.58,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                drag={hasMultipleSlides ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                dragMomentum={false}
                onDragEnd={(_, info) => handleDragEnd(info.offset.x)}
                className="min-w-0 touch-pan-y [grid-area:1/1]"
                role="group"
                aria-roledescription="slide"
                aria-label={`${activeIndex + 1} of ${volunteeringExperiences.length}: ${activeExperience.role}`}
                aria-live={isPlaying && !isHovered && !hasFocus ? "off" : "polite"}
              >
                <VolunteeringCard experience={activeExperience} />
              </motion.div>
            </AnimatePresence>
          </div>

          {hasMultipleSlides && (
            <div className="flex items-center justify-center">
              <div
                role="group"
                aria-label="Choose a volunteering experience"
                onFocusCapture={() => setHasFocus(true)}
                onBlurCapture={(event: FocusEvent<HTMLDivElement>) => {
                  const nextTarget = event.relatedTarget;
                  if (
                    !(nextTarget instanceof Node)
                    || !event.currentTarget.contains(nextTarget)
                  ) {
                    setHasFocus(false);
                  }
                }}
                className="flex items-center justify-center gap-3"
              >
                {volunteeringExperiences.map((experience, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={experience.id}
                      type="button"
                      aria-label={`Show ${experience.role} experience`}
                      aria-pressed={isActive}
                      onClick={() => showExperience(index, index > activeIndex ? 1 : -1)}
                      className={`size-3 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] ${
                        isActive
                          ? "scale-110 bg-gradient-to-br from-[#38BDF8] to-[#A855F7] shadow-[0_0_12px_rgba(124,58,237,0.75)]"
                          : "bg-[#E2E8F0] opacity-90 hover:opacity-100"
                      }`}
                    />
                  );
                })}
              </div>

            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default VolunteeringSection;
