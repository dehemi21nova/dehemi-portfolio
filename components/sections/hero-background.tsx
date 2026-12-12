"use client";

import { motion, useReducedMotion } from "motion/react";

const lightStreaks = [
  {
    path: "M 520 900 C 690 730 780 718 900 520 S 1100 165 1510 130",
    color: "#1678FF",
    width: 2,
  },
  {
    path: "M 625 920 C 782 750 850 755 974 540 S 1206 235 1515 272",
    color: "#A13CFF",
    width: 1.8,
  },
  {
    path: "M 490 810 C 665 650 754 670 853 497 S 1080 330 1490 385",
    color: "#27DFFF",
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
          backgroundImage:
            "radial-gradient(ellipse at 74% 44%, rgba(12, 72, 196, 0.22), transparent 43%), radial-gradient(ellipse at 90% 50%, rgba(145, 24, 193, 0.16), transparent 38%), linear-gradient(112deg, #030817 0%, #040817 56%, #070719 100%)",
        }}
      />

      <div className="absolute -right-32 top-[18%] h-[460px] w-[460px] rounded-full bg-[#124BFF]/15 blur-[145px]" />
      <div className="absolute -right-40 top-[28%] h-[420px] w-[420px] rounded-full bg-[#B115E8]/12 blur-[150px]" />
      <div className="absolute -bottom-48 left-[23%] h-[400px] w-[560px] rounded-full bg-[#135CFF]/10 blur-[150px]" />

      <div
        className="absolute inset-0 opacity-[0.1] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(112, 149, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(112, 149, 255, 0.2) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="hero-streak-cyan" x1="0" x2="1">
            <stop offset="0%" stopColor="#155BFF" stopOpacity="0" />
            <stop offset="52%" stopColor="#24CFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#24CFFF" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="hero-streak-violet" x1="0" x2="1">
            <stop offset="0%" stopColor="#7E35FF" stopOpacity="0" />
            <stop offset="58%" stopColor="#BD39FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F23ABF" stopOpacity="0.1" />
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
              initial={false}
              animate={
                reduceMotion
                  ? { strokeDashoffset: 0, opacity: 0.45 }
                  : { strokeDashoffset: [0, -320], opacity: [0.35, 0.8, 0.35] }
              }
              transition={{
                duration: index === 1 ? 24 : 30,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              style={{ filter: "drop-shadow(0 0 8px currentColor)" }}
            />
          </g>
        ))}
      </svg>

    </div>
  );
}
