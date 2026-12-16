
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
import { buttonClassName } from "@/components/ui/button";
import { motionTiming } from "@/components/ui/motion";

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
      className="site-section--hero relative isolate overflow-hidden scroll-mt-28"
    >
      <HeroBackground />

      <div className="site-container grid min-h-[calc(100svh-4rem)] grid-cols-1 items-center gap-0 md:grid-cols-[0.96fr_1.04fr]">
          {/* Hero content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : motionTiming.hero,
            }}
            className="relative z-10 min-w-0 py-12 md:py-16"
          >

            {/* Main heading */}
            <h1 className="text-[2.65rem] font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[4rem]">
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
            <p className="mt-3 text-lg font-semibold text-foreground sm:text-xl">
              {profile.headline}
            </p>

            {/* Description */}
            <p className="mt-3 max-w-[480px] text-sm leading-relaxed text-body sm:text-base">
              {profile.description}
            </p>

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href="#projects"
                className={buttonClassName("primary", "lg")}
              >
                Explore Portfolio
                <ArrowUpRight size={17} />
              </a>

              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName("secondary", "lg")}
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
                  className={buttonClassName("icon", "sm")}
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
