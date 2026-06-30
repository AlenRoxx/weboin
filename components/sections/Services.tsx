"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TiltCard } from "@/components/common/TiltCard";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Services() {
  return (
    <section id="services" className="relative px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Services built for brands that{" "}
              <span className="text-gradient">demand more</span>.
            </>
          }
          description="From first sketch to final pixel, we partner end-to-end to build digital experiences that perform as beautifully as they look."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="group"
              >
                <TiltCard className="h-full overflow-hidden rounded-3xl border-gradient">
                  <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl bg-surface/80 p-8 transition-colors duration-500 group-hover:bg-surface-light/90 sm:p-10">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-accent-blue/30 via-accent-purple/20 to-transparent opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="font-display absolute right-7 top-6 text-6xl font-bold text-white/5 transition-colors duration-500 group-hover:text-white/10"
                    >
                      {service.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/20 via-accent-purple/20 to-accent-cyan/20 ring-1 ring-white/10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                      <Icon className="h-6 w-6 text-accent-cyan" strokeWidth={1.6} />
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:-translate-y-0.5 sm:text-[1.7rem]">
                        {service.title}
                      </h3>
                      <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <ul className="flex flex-wrap gap-2 pt-2">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-dim"
                            >
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center gap-2 pt-2 text-sm font-medium text-foreground/80 transition-colors group-hover:text-accent-cyan">
                      Learn more
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
