
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile, navigation } from "@/data/profile";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:pt-6">
      <nav
        aria-label="Main navigation"
        className={`
          mx-auto flex max-w-[1200px]
          items-center justify-between
          rounded-2xl border px-5 py-3
          backdrop-blur-xl
          transition-colors duration-300
          md:px-8
          ${
            scrolled
              ? "border-white/15 bg-[#050509]/90"
              : "border-white/10 bg-white/[0.035]"
          }
        `}
      >
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          {profile.brand.slice(0, -1)}
          <span className="text-cyan">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-cyan"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="
            hidden items-center gap-2
            rounded-xl bg-primary px-5 py-3
            text-sm font-medium text-white
            transition-all hover:brightness-125
            md:inline-flex
          "
        >
          Let&apos;s Talk
          <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
          className="rounded-lg p-2 text-foreground md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="
              mx-auto mt-3 max-w-[1200px]
              rounded-2xl border border-white/10
              bg-[#101522] p-5 md:hidden
            "
          >
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="
                    rounded-lg px-4 py-3
                    text-muted transition-colors
                    hover:bg-white/5 hover:text-cyan
                  "
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
