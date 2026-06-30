"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useMediaQuery";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <OrbFallback />,
});

function OrbFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-56 w-56 animate-pulse-glow rounded-full bg-gradient-to-br from-accent-blue via-accent-purple to-accent-cyan blur-2xl sm:h-72 sm:w-72" />
    </div>
  );
}

export function HeroSceneLoader() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <OrbFallback />;
  }

  return <HeroScene />;
}
