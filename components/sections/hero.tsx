
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

import { HeroBackground } from "@/components/sections/hero-background";
import { HeroPortrait } from "@/components/sections/hero-portrait";
import { RotatingText } from "@/components/animations/rotating-text";
import { profile } from "@/data/profile";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  const socialLinks = [
    {
      label: "GitHub",
      href: profile.social.github,
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: profile.social.linkedin,
      icon: Linkedin,
    },
    {
      label: "Email",
      href: profile.social.email
        ? `mailto:${profile.social.email}`
        : "",
      icon: Mail,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="home"
      className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden scroll-mt-28 bg-[#030817]"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1320px] grid-cols-1 items-center gap-0 px-5 sm:px-8 md:grid-cols-[0.96fr_1.04fr] md:px-10 lg:px-14">
          {/* Hero content */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
            className="relative z-10 min-w-0 py-12 md:py-16"
          >

            {/* Availability */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#A044F5]/60 bg-[#10152B]/80 px-3.5 py-1.5 shadow-[0_0_22px_#2454FF25]">
              <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#34D399]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.19em] text-white/85 sm:text-xs">
                {profile.availability}
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-[2.65rem] font-bold leading-[1.06] tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-[4rem]">
              Hey, I&apos;m
              <span className="block">
                {profile.name}.
              </span>
            </h1>

            {/* Dynamic profession */}
            <div className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.65rem]">
              <RotatingText words={profile.roles} />
            </div>

            {/* Headline */}
            <p className="mt-3 text-lg font-semibold text-[#F5F5F7] sm:text-xl">
              {profile.headline}
            </p>

            {/* Description */}
            <p className="mt-3 max-w-[480px] text-sm leading-relaxed text-[#C2C9D8] sm:text-base">
              {profile.description}
            </p>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#87F2FF] bg-gradient-to-r from-[#31C8FF] via-[#326DFF] to-[#9C22FF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_#1B9BFF80,0_0_42px_#A044F540] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_#32DFFF]"
              >
                Explore Work
                <ArrowUpRight size={17} />
              </a>

              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#8D76C8] bg-[#080B18]/70 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[#32DFFF] hover:bg-white/[0.07]"
              >
                <Download size={17} />
                View CV
              </a>
            </div>

            {/* Social media links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={
                    item.label === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#101522]/75 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#32DFFF]/60 hover:text-[#32DFFF]"
                >
                  <item.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Transparent cyber portrait */}
          <HeroPortrait />
      </div>

    </section>
  );
}
