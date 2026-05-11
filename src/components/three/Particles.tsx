"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticlesProps {
  count?: number;
  radius?: number;
  size?: number;
  color?: string;
}

/**
 * Particles — a field of floating ambient particles distributed in a
 * spherical shell around the sun. Acts as cosmic dust for depth.
 */
export function Particles({
  count = 1500,
  radius = 12,
  size = 0.025,
  color = "#F4A024",
}: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Daylight palette — deep gold, bronze, and navy ink so motes read
    // as warm floating dust against the cream sky (not additive whites).
    const baseColor = new THREE.Color(color);
    const altColor = new THREE.Color("#1E3A6D");
    const deepColor = new THREE.Color("#7A4F0E");

    for (let i = 0; i < count; i++) {
      const r = radius * (0.4 + Math.random() * 0.7);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mix = Math.random();
      let c: THREE.Color;
      if (mix < 0.55) c = baseColor.clone();
      else if (mix < 0.85) c = deepColor.clone();
      else c = altColor.clone();

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() * size + size * 0.4;
    }

    return { positions, colors, sizes };
  }, [count, radius, size, color]);

  useFrame((state) => {
    if (pointsRef.current) {
      const t = state.clock.getElapsedTime();
      pointsRef.current.rotation.y = t * 0.015;
      pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}
