
"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Cloud,
  Layers3,
  Sparkles,
} from "lucide-react";

import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RotatingText } from "@/components/animations/rotating-text";
import { profile } from "@/data/profile";

const features = [
  {
    title: "Development",
    description: "Building modern digital experiences.",
    icon: Code2,
  },
  {
    title: "Cloud & DevOps",
    description: "Exploring scalable infrastructure.",
    icon: Cloud,
  },
  {
    title: "UI/UX Design",
    description: "Designing with purpose and clarity.",
    icon: Layers3,
  },
  {
    title: "Innovation",
    description: "Always learning. Always evolving.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <main
      id="home"
      className="ambient-glow min-h-screen pt-24"
    >
      {/* Premium Navigation Bar */}
      <Navbar />

      {/* Design System Preview */}
      <section className="section-container section-spacing">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-6 text-xs tracking-[0.3em] text-cyan">
            CYBER LUXE — DESIGN SYSTEM
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Hey, I&apos;m Dehemi.

            <div className="mt-2 text-3xl sm:text-4xl lg:text-5xl">
  <RotatingText words={profile.roles} />
</div>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Exploring technology, creativity and
            the future of digital innovation.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              onClick={() =>
                document
                  .getElementById("features")
                  ?.scrollIntoView()
              }
            >
              Explore design
              <ArrowUpRight size={17} />
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                document
                  .getElementById("palette")
                  ?.scrollIntoView()
              }
            >
              View colours
            </Button>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div
          id="features"
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
            >
              <Card className="h-full">
                <feature.icon
                  className="mb-5 text-cyan"
                  size={30}
                />

                <h2 className="text-xl font-semibold">
                  {feature.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Brand Colour Palette */}
        <div
          id="palette"
          className="glass-panel mt-12 p-6"
        >
          <p className="mb-5 text-sm text-muted">
            Brand colour palette
          </p>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {[
              "#050509",
              "#030D30",
              "#2454FF",
              "#32DFFF",
              "#A044F5",
              "#F5F5F7",
            ].map((colour) => (
              <div key={colour}>
                <div
                  className="h-16 rounded-lg border border-border"
                  style={{ backgroundColor: colour }}
                />

                <p className="mt-2 text-center text-xs text-muted">
                  {colour}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-xs tracking-widest text-muted">
          DEHEMI — DESIGN SYSTEM V1.0
        </p>
      </section>
    </main>
  );
}
