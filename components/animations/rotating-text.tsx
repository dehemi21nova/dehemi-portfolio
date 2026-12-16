
"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { motionTiming } from "@/components/ui/motion";

interface RotatingTextProps {
  words: readonly string[];
  interval?: number;
}

export function RotatingText({
  words,
  interval = 2800,
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (words.length < 2 || reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => {
        return (current + 1) % words.length;
      });
    }, interval);

    return () => window.clearInterval(timer);
  }, [words.length, interval, reduceMotion]);

  if (!words.length) return null;

  const currentWord = words[index % words.length];

  return (
    <span className="relative block min-h-[1.4em] overflow-hidden">
      <span className="sr-only">
        {words.join(", ")}
      </span>

      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          aria-hidden="true"
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -18,
          }}
          transition={{
            duration: reduceMotion ? 0 : motionTiming.standard,
          }}
          className="gradient-text block"
        >
          {currentWord}.
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
