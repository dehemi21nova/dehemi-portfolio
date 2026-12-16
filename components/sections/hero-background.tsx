"use client";

import { motion, useReducedMotion } from "motion/react";

const lightStreaks = [
  {
    path: "M 520 900 C 690 730 780 718 900 520 S 1100 165 1510 130",
    color: "var(--site-accent-blue)",
    width: 2,
  },
  {
    path: "M 625 920 C 782 750 850 755 974 540 S 1206 235 1515 272",
    color: "var(--site-accent-purple)",
    width: 1.8,
  },
  {
    path: "M 490 810 C 665 650 754 670 853 497 S 1080 330 1490 385",
    color: "var(--site-accent-cyan)",
    width: 1.4,
  },
];

export function HeroBackground() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion !== false;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "var(--site-hero-background)",
        }}
      />

      <div className="site-glow-orb--blue absolute -right-32 top-[18%] h-[460px] w-[460px] rounded-full blur-[145px]" />
      <div className="site-glow-orb--purple absolute -right-40 top-[28%] h-[420px] w-[420px] rounded-full blur-[150px]" />
      <div className="site-glow-orb--blue absolute -bottom-48 left-[23%] h-[400px] w-[560px] rounded-full blur-[150px]" />

      <div
        className="site-hero-grid absolute inset-0 opacity-[0.1] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="hero-streak-cyan" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--site-accent-blue)" stopOpacity="0" />
            <stop offset="52%" stopColor="var(--site-accent-cyan)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--site-accent-cyan)" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="hero-streak-violet" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--site-accent-purple)" stopOpacity="0" />
            <stop offset="58%" stopColor="var(--site-accent-purple)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--site-accent-purple)" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {lightStreaks.map((streak, index) => (
          <g key={streak.path}>
            <path
              d={streak.path}
              fill="none"
              stroke={index === 1 ? "url(#hero-streak-violet)" : "url(#hero-streak-cyan)"}
              strokeWidth={streak.width * 4}
              opacity="0.16"
            />
            <motion.path
              d={streak.path}
              fill="none"
              stroke={streak.color}
              strokeWidth={streak.width}
              strokeLinecap="round"
              strokeDasharray="2 30"
              initial={{ strokeDashoffset: 0, opacity: 0.35 }}
              animate={
                reduceMotion
                  ? { strokeDashoffset: 0, opacity: 0.45 }
                  : { strokeDashoffset: [0, -320], opacity: [0.35, 0.8, 0.35] }
              }
              transition={{
                duration: reduceMotion ? 0 : index === 1 ? 24 : 30,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="drop-shadow-[0_0_8px_currentColor]"
            />
          </g>
        ))}
      </svg>

    </div>
  );
}
