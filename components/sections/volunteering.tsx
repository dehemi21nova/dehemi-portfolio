"use client";

import { useEffect, useState, type FocusEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  volunteeringExperiences,
  type VolunteeringExperience,
} from "@/data/volunteering";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motionEaseStandard, motionTiming } from "@/components/ui/motion";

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
    <Card as="article" variant="interactive" className="overflow-hidden p-0">
      <div className="ui-card__content grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-[minmax(0,0.32fr)_1px_minmax(0,0.68fr)] md:gap-5 lg:gap-7 lg:p-7">
        <div className="min-w-0 md:py-1">
          <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
            {experience.role}
          </h3>
          <p className="mt-3 break-words text-base italic leading-relaxed text-secondary sm:text-lg">
            {experience.organization}
          </p>
          <p className="mt-1 break-words text-sm leading-relaxed text-muted sm:text-[15px]">
            {experience.university}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
            {experience.period}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="site-divider h-px w-full md:h-full md:min-h-32 md:w-px md:justify-self-center"
        />

        <div className="min-w-0 md:py-1 md:pl-1">
          <h3 className="text-lg font-bold leading-snug text-foreground sm:text-xl">
            {experience.heading}
          </h3>
          <div className="mt-3 space-y-3">
            {experience.description.map((paragraph, index) => (
              <p
                key={`${experience.id}-description-${index}`}
                className="text-sm leading-relaxed text-secondary sm:text-base sm:leading-[1.7]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {experience.projects && experience.projects.length > 0 && (
            <div className="mt-5">
              <h4 className="text-base font-bold text-foreground sm:text-lg">
                Key Projects &amp; Initiatives
              </h4>
              <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {experience.projects.map((project) => (
                  <li
                    key={project}
                    className="relative min-w-0 break-words pl-4 text-sm leading-relaxed text-secondary before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:-translate-y-1/2 before:rounded-full before:bg-[var(--site-accent-purple)] sm:text-[15px]"
                  >
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Card>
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
      className="site-section"
    >
      <div className="site-container">
        <SectionTitle
          id="volunteering-heading"
          title="Volunteering & Community Work"
          className="mb-7 sm:mb-8"
        />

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
            className="grid min-w-0 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-border-focus)]"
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
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: reduceMotion ? 0 : motionTiming.carousel,
                  ease: motionEaseStandard,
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
                    <Button
                      key={experience.id}
                      type="button"
                      variant="icon"
                      size="sm"
                      aria-label={`Show ${experience.role} experience`}
                      aria-pressed={isActive}
                      onClick={() => showExperience(index, index > activeIndex ? 1 : -1)}
                      className={`ui-carousel-dot ${isActive ? "is-active" : ""}`}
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
