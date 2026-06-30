"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { navLinks } from "@/data/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeId = useActiveSection(navLinks.map((link) => link.href.replace("#", "")));
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <div
          className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 ${
            isScrolled
              ? "border-white/10 bg-background/70 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
              : "border-white/5 bg-white/[0.02] backdrop-blur-md"
          }`}
        >
          <Link href="#home" className="group flex items-center gap-2 pl-2">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan">
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan blur-md opacity-60 transition-opacity group-hover:opacity-90" />
              <span className="relative font-display text-sm font-bold text-background">V</span>
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">Vertex</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  <span className={isActive ? "text-foreground" : ""}>{link.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/8 border border-white/10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden lg:inline-flex">
              <Link href="#contact">
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open menu"
              className="glass flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        links={navLinks}
        activeId={activeId}
      />
    </>
  );
}
