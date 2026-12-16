"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  allTechnologies,
  skillCategories,
  type SkillCategory,
  type Technology,
} from "@/data/skills";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motionTiming } from "@/components/ui/motion";

function TechnologyLogo({ technology }: { technology: Technology }) {
  const { Icon, name, color } = technology;

  return (
    <Card variant="flat" className="flex min-w-24 shrink-0 flex-col items-center justify-center gap-3 px-4 py-5 text-center sm:min-w-28 sm:px-5">
      <Icon aria-hidden="true" size={34} style={{ color }} />
      <span className="text-sm font-medium text-secondary">{name}</span>
    </Card>
  );
}

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion === true;
  const [selectedCategory, setSelectedCategory] =
    useState<"all" | SkillCategory>("all");

  const selectedSkills = skillCategories.find(
    (category) => category.id === selectedCategory,
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="site-section"
    >
      <div className="site-container">
        <SectionTitle
          id="skills-heading"
          title="Technical Skills"
          className="mb-5"
        />
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-secondary sm:mb-10 sm:text-lg">
          Technologies and tools I use to bring ideas to life.
        </p>

        <div
          role="group"
          aria-label="Skill categories"
          className="mb-8 flex flex-wrap gap-2.5 sm:mb-10 sm:gap-3"
        >
          <Button
            type="button"
            variant={selectedCategory === "all" ? "primary" : "outline"}
            size="sm"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className="whitespace-nowrap px-4 sm:px-5"
          >
            ALL
          </Button>
          {skillCategories.map((category) => {
            const isSelected = selectedCategory === category.id;

            return (
              <Button
                key={category.id}
                type="button"
                variant={isSelected ? "primary" : "outline"}
                size="sm"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap px-4 sm:px-5"
              >
                {category.name}
              </Button>
            );
          })}
        </div>

        {selectedCategory === "all" ? (
          <div
            role="region"
            aria-label="All technologies"
            className="overflow-hidden"
          >
            <motion.div
              className="flex w-max"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                x: reduceMotion ? "0%" : ["0%", "-50%"],
              }}
              transition={{
                opacity: { duration: reduceMotion ? 0 : motionTiming.quick },
                x: {
                  duration: reduceMotion ? 0 : motionTiming.marquee,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "linear",
                },
              }}
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
                >
                  {allTechnologies.map((technology) => (
                    <TechnologyLogo
                      key={`${copy}-${technology.name}`}
                      technology={technology}
                    />
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        ) : (
          <div aria-live="polite">
            <h3 className="mb-5 text-xl font-semibold text-foreground sm:mb-6 sm:text-2xl">
              {selectedSkills?.name}
            </h3>
            {selectedSkills && (
              <motion.div
                key={selectedSkills.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : motionTiming.quick,
                  ease: "easeOut",
                }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
              >
                {selectedSkills.technologies.map((technology) => (
                  <TechnologyLogo
                    key={technology.name}
                    technology={technology}
                  />
                ))}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
