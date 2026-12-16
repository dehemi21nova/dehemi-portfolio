
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { profile, navigation } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { motionTiming } from "@/components/ui/motion";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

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
        className={`site-navbar mx-auto flex max-w-[1200px] items-center justify-between rounded-2xl border px-5 py-3 backdrop-blur-xl md:px-8 ${
          scrolled ? "site-navbar--scrolled" : ""
        }`}
      >
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          {profile.brand.slice(0, -1)}
          <span className="text-[var(--site-accent-blue)]">.</span>
        </a>

        <div className="ml-auto hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="site-nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </Button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : motionTiming.quick }}
            className="site-mobile-menu mx-auto mt-3 max-w-[1200px] p-5 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="site-nav-link block rounded-lg px-4 py-3 hover:bg-white/5"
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
