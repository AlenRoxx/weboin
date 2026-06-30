"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/data/portfolio";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard } from "@/components/common/TiltCard";
import { MagneticWrap } from "@/components/common/MagneticWrap";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Portfolio() {
  return (
    <section id="portfolio" className="relative px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Projects that <span className="text-gradient">speak for themselves</span>.
              </>
            }
            description="A curated collection of brand, product, and web design work crafted for ambitious clients."
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="group"
              data-cursor-hover
            >
              <TiltCard maxTilt={5} className="rounded-3xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-surface">
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.category} project thumbnail`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 transition-opacity duration-500 group-hover:from-black/90" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-accent-blue/0 via-accent-purple/0 to-accent-cyan/0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:from-accent-blue/30 group-hover:via-accent-purple/20 group-hover:to-accent-cyan/30 group-hover:opacity-100"
                  />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                    <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-white/60">{item.year}</span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div className="flex flex-col gap-1.5 transition-transform duration-500 group-hover:-translate-y-1">
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="max-w-[24ch] text-sm text-white/65">{item.description}</p>
                    </div>
                    <MagneticWrap className="shrink-0">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </MagneticWrap>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
