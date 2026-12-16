
"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { motion, useReducedMotion } from "motion/react";

import { profile } from "@/data/profile";
import { SectionTitle } from "@/components/ui/section-title";
import { buttonClassName } from "@/components/ui/button";
import { motionTiming } from "@/components/ui/motion";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion !== false;

  const socialLinks = [
    {
      label: "GitHub",
      href: profile.social.github,
      icon: <FaGithub size={23} aria-hidden="true" />,
    },
    {
      label: "LinkedIn",
      href: profile.social.linkedin,
      icon: <FaLinkedinIn size={23} aria-hidden="true" />,
    },
    {
      label: "Email",
      href: profile.social.email ? `mailto:${profile.social.email}` : "",
      icon: <Mail size={23} aria-hidden="true" />,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="site-section"
    >
      <div className="site-container grid w-full grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_1px_minmax(0,1.1fr)] md:gap-6 lg:grid-cols-[minmax(0,0.82fr)_1px_minmax(0,1.58fr)] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : motionTiming.reveal, ease: "easeOut" }}
          className="flex min-w-0 flex-col items-center text-center"
        >
          <motion.div
            initial={{
              boxShadow:
                "0 0 22px rgba(0, 229, 255, 0.28), 0 0 40px rgba(124, 58, 237, 0.2)",
            }}
            animate={{
              boxShadow: [
                "0 0 22px rgba(0, 229, 255, 0.28), 0 0 40px rgba(124, 58, 237, 0.2)",
                "0 0 30px rgba(0, 102, 255, 0.42), 0 0 52px rgba(208, 0, 255, 0.28)",
                "0 0 22px rgba(0, 229, 255, 0.28), 0 0 40px rgba(124, 58, 237, 0.2)",
              ],
            }}
            transition={{
              duration: reduceMotion ? 0 : motionTiming.glow,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="rounded-full bg-[conic-gradient(from_215deg,#00E5FF_0deg,#0066FF_118deg,#7C3AED_238deg,#D000FF_320deg,#00E5FF_360deg)] p-[5px]"
          >
            <div className="relative size-56 overflow-hidden rounded-full bg-[#08256B] sm:size-60 md:size-[250px] lg:size-[300px]">
              <Image
                src={profile.portrait}
                alt={`${profile.name} portrait`}
                fill
                sizes="(max-width: 768px) 224px, (max-width: 1024px) 250px, 300px"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </motion.div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#7C3AED] sm:w-10" />
            <p className="text-base font-medium text-secondary sm:text-lg">
              Undergraduate Student
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D000FF] sm:w-10" />
          </div>

          <h3 className="mt-2 whitespace-nowrap text-[22px] font-bold tracking-tight text-foreground sm:text-2xl lg:text-[30px]">
            {profile.name}
          </h3>

          <nav aria-label="Social media" className="mt-5">
            <ul className="flex items-center justify-center gap-3.5">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target={item.label === "Email" ? undefined : "_blank"}
                    rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                    className={buttonClassName("icon", "lg", "size-[52px] rounded-[15px]")}
                  >
                    <span className="flex size-full items-center justify-center rounded-[14px] text-foreground">
                      {item.icon}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>

        <div
          aria-hidden="true"
          className="site-divider hidden h-[78%] w-px place-self-center opacity-80 shadow-[var(--site-shadow-accent)] md:block"
        />

        <motion.div
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : motionTiming.reveal,
            delay: reduceMotion ? 0 : 0.08,
            ease: "easeOut",
          }}
          className="min-w-0 md:pl-1"
        >
          <SectionTitle id="about-heading" title="About Me" />

          <p className="mt-5 max-w-[920px] text-base leading-[1.75] text-secondary sm:text-lg lg:mt-6 lg:text-xl">
            I’m an IT undergraduate with a passion for UI/UX Engineering, DevOps,
            and AI. I enjoy building meaningful, user-centred digital solutions
            that solve real-world problems. I’m also active in the tech community,
            leading initiatives, and collaborating on projects that create impact.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
