"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

export function FloatingObject() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.15;
    meshRef.current.rotation.x += delta * 0.06;

    const targetX = state.pointer.y * 0.3;
    const targetY = state.pointer.x * 0.3;
    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.02;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.02;

    const t = state.clock.getElapsedTime();
    meshRef.current.position.x = Math.sin(t * 0.3) * 0.15;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={meshRef} scale={1.9}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#7c3aed"
          attach="material"
          distort={0.42}
          speed={2}
          roughness={0.15}
          metalness={0.85}
          emissive="#3b82f6"
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}
