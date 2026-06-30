"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { navLinks, socialLinks } from "@/data/nav";
import { siteConfig } from "@/constants/site";
import { MagneticWrap } from "@/components/common/MagneticWrap";
import { scrollToTop } from "@/lib/lenis-instance";

const footerColumns = [
  {
    title: "Navigate",
    links: navLinks,
  },
  {
    title: "Services",
    links: [
      { label: "Brand Identity", href: "#services" },
      { label: "Web Design", href: "#services" },
      { label: "Product Design", href: "#services" },
      { label: "Motion & 3D", href: "#services" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-6 pb-8 pt-20 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Link href="#home" className="group flex w-fit items-center gap-2">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan">
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan blur-md opacity-60 transition-opacity group-hover:opacity-90" />
                <span className="relative font-display text-sm font-bold text-background">V</span>
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">Vertex</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <MagneticWrap key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      data-cursor-hover
                      className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </MagneticWrap>
                );
              })}
            </div>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
              <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-dim">
                {column.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-dim">
              Contact
            </h4>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {siteConfig.email}
            </a>
            <span className="text-sm text-muted">{siteConfig.location}</span>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-muted-dim">
            © {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
