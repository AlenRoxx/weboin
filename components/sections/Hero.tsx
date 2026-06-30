"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticWrap } from "@/components/common/MagneticWrap";
import { TextReveal } from "@/components/common/TextReveal";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { ParticleField } from "@/components/background/ParticleField";
import { HeroSceneLoader } from "@/components/three/HeroSceneLoader";
import { useMousePosition } from "@/hooks/useMousePosition";
import { stats, clientLogos } from "@/data/stats";

export function Hero() {
  const { normalizedX, normalizedY } = useMousePosition();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-32 sm:pt-36"
    >
      <ParticleField className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-30%] top-[30%] z-0 h-[60vmin] w-[60vmin] max-w-[640px] max-h-[640px] opacity-60 sm:right-[-5%] sm:top-[8%] sm:h-[70vmin] sm:w-[70vmin] sm:opacity-100"
        style={{
          transform: `translate3d(${normalizedX * -14}px, ${normalizedY * -14}px, 0)`,
        }}
      >
        <HeroSceneLoader />
      </motion.div>

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-muted"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
          Available for new projects
        </motion.div>

        <h1 className="font-display mt-7 max-w-4xl text-[13vw] font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.5rem]">
          <TextReveal text="We design the future of" delay={0.25} />
          <br />
          <TextReveal text="digital experiences" delay={0.7} gradientWords={["digital", "experiences"]} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.15 }}
          className="mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
        >
          Vertex is a premium design agency crafting brand identities, websites, and digital
          products for companies that refuse to blend in.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticWrap>
            <Button asChild size="lg">
              <Link href="#contact">
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </MagneticWrap>
          <MagneticWrap>
            <Button asChild variant="outline" size="lg">
              <Link href="#portfolio">View Our Work</Link>
            </Button>
          </MagneticWrap>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-4 sm:gap-6"
        >
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-1">
              <span className="font-display text-3xl font-semibold sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-sm text-muted-dim">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mt-10 mb-8 flex flex-col gap-4"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-dim">
            Trusted by ambitious teams
          </span>
          <div className="relative overflow-hidden mask-fade-x">
            <div className="flex w-max animate-marquee items-center gap-14">
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                <span
                  key={`${logo.id}-${index}`}
                  className="font-display whitespace-nowrap text-xl font-semibold text-muted-dim/70 transition-colors hover:text-foreground"
                >
                  {logo.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="relative z-10 mx-auto mb-8 hidden flex-col items-center gap-2 sm:flex"
      >
        <a
          href="#services"
          aria-label="Scroll to services"
          className="flex flex-col items-center gap-2 text-muted-dim transition-colors hover:text-foreground"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
