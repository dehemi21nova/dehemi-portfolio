
"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { motion, useReducedMotion } from "motion/react";

import { profile } from "@/data/profile";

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
      className="relative isolate scroll-mt-28 overflow-hidden bg-[#030B1C]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 8% 52%, rgba(0, 91, 255, 0.13), transparent 34%), radial-gradient(ellipse at 95% 48%, rgba(124, 58, 237, 0.12), transparent 36%), linear-gradient(180deg, #030817 0%, #030B1C 30%, #030B1C 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute -left-44 top-[38%] h-[360px] w-[360px] rounded-full bg-[#0066FF]/10 blur-[130px]" />
        <div className="absolute -right-48 top-[28%] h-[380px] w-[380px] rounded-full bg-[#D000FF]/10 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-6 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_1px_minmax(0,1.1fr)] md:gap-6 md:px-10 md:pt-14 md:pb-20 lg:grid-cols-[minmax(0,0.82fr)_1px_minmax(0,1.58fr)] lg:gap-12 lg:px-14 lg:pt-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
          className="flex min-w-0 flex-col items-center text-center"
        >
          <motion.div
            animate={
              reduceMotion
                ? { boxShadow: "0 0 24px rgba(0, 102, 255, 0.3)" }
                : {
                    boxShadow: [
                      "0 0 22px rgba(0, 229, 255, 0.28), 0 0 40px rgba(124, 58, 237, 0.2)",
                      "0 0 30px rgba(0, 102, 255, 0.42), 0 0 52px rgba(208, 0, 255, 0.28)",
                      "0 0 22px rgba(0, 229, 255, 0.28), 0 0 40px rgba(124, 58, 237, 0.2)",
                    ],
                  }
            }
            transition={{
              duration: reduceMotion ? 0 : 4,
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
            <p className="text-base font-medium text-[#E3E8F3] sm:text-lg">
              Undergraduate Student
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D000FF] sm:w-10" />
          </div>

          <h3 className="mt-2 whitespace-nowrap text-[22px] font-bold tracking-tight text-white sm:text-2xl lg:text-[30px]">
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
                    className="group flex size-[52px] items-center justify-center rounded-[15px] bg-gradient-to-br from-[#00B8FF] via-[#2454FF] to-[#D000FF] p-px transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(47,126,255,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#32DFFF]"
                  >
                    <span className="flex size-full items-center justify-center rounded-[14px] bg-[#061022] text-white transition-colors group-hover:bg-[#0B1530]">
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
          className="hidden h-[78%] w-px place-self-center bg-gradient-to-b from-transparent via-[#415BFF] to-[#D000FF] shadow-[0_0_10px_rgba(124,58,237,0.55)] md:block"
        />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.65,
            delay: reduceMotion ? 0 : 0.08,
            ease: "easeOut",
          }}
          className="min-w-0 md:pl-1"
        >
          <h2
            id="about-heading"
            className="text-[2.6rem] font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="relative mr-0.5 inline-flex items-center">
              <span
                aria-hidden="true"
                className="absolute -left-[0.12em] top-[0.13em] size-[0.82em] rounded-full bg-gradient-to-br from-[#00E5FF] via-[#0066FF] to-[#D000FF] shadow-[0_0_24px_rgba(0,180,255,0.55)]"
              />
              <span className="relative z-10">A</span>
            </span>
            bout Me
          </h2>

          <p className="mt-5 max-w-[920px] text-base leading-[1.75] text-[#D5D9E5] sm:text-lg lg:mt-6 lg:text-xl">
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
