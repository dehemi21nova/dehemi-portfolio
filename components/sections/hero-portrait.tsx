
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { UserRound } from "lucide-react";
import { motionTiming } from "@/components/ui/motion";

export function HeroPortrait() {
  const reduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative isolate mx-auto h-[350px] w-full max-w-[500px] sm:h-[430px] md:h-[560px] md:max-w-[680px] lg:h-[660px]">
      {/* Soft light behind the transparent subject */}
      <div
        aria-hidden="true"
        className="site-glow-orb--blue absolute bottom-[8%] right-[10%] h-[65%] w-[75%] rounded-full blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="site-glow-orb--purple absolute right-[4%] top-[18%] h-[48%] w-[52%] rounded-full blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reduceMotion ? 0 : motionTiming.hero, ease: "easeOut" }}
        className="absolute inset-0"
      >
        {!imageError ? (
          <Image
            src="/images/neon-cyber-woman.webp"
            alt="Neon cyberpunk woman working at a laptop"
            fill
            preload
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 680px"
            className="object-contain object-bottom drop-shadow-[0_0_30px_var(--site-glow-blue)]"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <UserRound
              size={100}
              className="text-foreground/20"
            />
          </div>
        )}
      </motion.div>
    </div>
  );
}
