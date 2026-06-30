"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import type { NavLink } from "@/types";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
  activeId: string;
}

const menuVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } },
};

export function MobileMenu({ isOpen, onClose, links, activeId }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-xl lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-6 py-6">
            <span className="font-display text-lg font-semibold tracking-tight">Vertex</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="glass flex h-11 w-11 items-center justify-center rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <motion.nav
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-1 flex-col justify-center gap-2 px-8"
          >
            {links.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <motion.div key={link.href} variants={itemVariants}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center justify-between border-b border-white/10 py-5 font-display text-4xl font-medium tracking-tight transition-colors ${
                      isActive ? "text-gradient" : "text-foreground/90 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-7 w-7 text-muted" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>

          <motion.div variants={itemVariants} initial="hidden" animate="visible" className="px-8 pb-10">
            <Button asChild size="lg" className="w-full">
              <Link href="#contact" onClick={onClose}>
                Start a Project
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
