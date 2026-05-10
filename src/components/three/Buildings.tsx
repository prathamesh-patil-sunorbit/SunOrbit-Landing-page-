"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BuildingsProps {
  count?: number;
  ringRadius?: number;
}

/**
 * Buildings — futuristic city silhouettes arranged on a circular plate
 * around the sun. Each building has a glowing top and faint emissive
 * windows to suggest a luminous skyline.
 */
export function Buildings({ count = 28, ringRadius = 5.2 }: BuildingsProps) {
  const groupRef = useRef<THREE.Group>(null);

  const buildings = useMemo(() => {
    const arr: {
      pos: [number, number, number];
      size: [number, number, number];
      color: string;
      glowColor: string;
    }[] = [];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = ringRadius + (Math.random() - 0.5) * 0.6;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      const height = 0.6 + Math.random() * 1.6;
      const width = 0.18 + Math.random() * 0.18;
      const depth = 0.18 + Math.random() * 0.18;

      arr.push({
        pos: [x, height / 2 - 0.5, z],
        size: [width, height, depth],
        color: i % 3 === 0 ? "#1E3A6D" : "#0A1024",
        glowColor: i % 4 === 0 ? "#F4A024" : "#F8F8F8",
      });
    }
    return arr;
  }, [count, ringRadius]);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = t * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.2, 0]} rotation={[Math.PI * 0.05, 0, 0]}>
      {/* Base ring (glass platform) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <ringGeometry args={[ringRadius - 0.4, ringRadius + 0.4, 128]} />
        <meshBasicMaterial
          color="#1E3A6D"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Buildings */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos as any}>
          <mesh>
            <boxGeometry args={b.size as any} />
            <meshStandardMaterial
              color={b.color}
              metalness={0.85}
              roughness={0.25}
              emissive={b.glowColor}
              emissiveIntensity={0.08}
            />
          </mesh>
          {/* Glowing top */}
          <mesh position={[0, b.size[1] / 2 + 0.02, 0]}>
            <boxGeometry args={[b.size[0] * 0.6, 0.04, b.size[2] * 0.6]} />
            <meshBasicMaterial color={b.glowColor} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
