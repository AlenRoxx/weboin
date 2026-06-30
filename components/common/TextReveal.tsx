"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  gradientWords?: string[];
}

const container = {
  hidden: {},
  visible: (delay: number) => ({
    transition: { staggerChildren: 0.07, delayChildren: delay },
  }),
};

const word = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function TextReveal({ text, className, delay = 0, gradientWords = [] }: TextRevealProps) {
  const words = text.split(" ");

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="visible"
      custom={delay}
      className={cn("inline", className)}
      aria-label={text}
    >
      {words.map((w, i) => {
        const isGradient = gradientWords.includes(w.replace(/[^a-zA-Z]/g, ""));
        return (
          <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              variants={word}
              className={cn("inline-block", isGradient && "text-gradient")}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
