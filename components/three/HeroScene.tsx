"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { FloatingObject } from "@/components/three/FloatingObject";

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={1.4} color="#60a5fa" />
      <pointLight position={[-4, -2, -2]} intensity={1.2} color="#c084fc" />
      <Suspense fallback={null}>
        <FloatingObject />
        <Environment preset="city" environmentIntensity={0.5} />
      </Suspense>
    </Canvas>
  );
}
