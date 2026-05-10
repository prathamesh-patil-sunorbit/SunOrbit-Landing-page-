"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BuildingsProps {
  count?: number;
  ringRadius?: number;
}

interface Bldg {
  pos: [number, number, number];
  size: [number, number, number];
  color: string;
  crownColor: string;
  beaconColor: string;
  beaconSeed: number;
}

/**
 * Buildings — futuristic dark-metallic city silhouettes arranged on a
 * circular plate around the sun. Clean architectural look — no fake
 * window stripes; just smooth metallic surfaces with a glowing roof
 * crown and a pulsing beacon on top.
 */
export function Buildings({ count = 28, ringRadius = 6.8 }: BuildingsProps) {
  const groupRef = useRef<THREE.Group>(null);
  const beaconsRef = useRef<THREE.Group>(null);

  const buildings = useMemo<Bldg[]>(() => {
    const arr: Bldg[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.06;
      const radius = ringRadius + (Math.random() - 0.5) * 0.6;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const height = 0.55 + Math.random() * 1.6;
      const width = 0.18 + Math.random() * 0.18;
      const depth = 0.18 + Math.random() * 0.18;
      arr.push({
        pos: [x, height / 2 - 0.5, z],
        size: [width, height, depth],
        color: i % 4 === 0 ? "#1E3A6D" : "#0A1024",
        crownColor: i % 3 === 0 ? "#F4A024" : "#FFD27A",
        beaconColor: i % 2 === 0 ? "#F4A024" : "#FFD27A",
        beaconSeed: Math.random() * 100,
      });
    }
    return arr;
  }, [count, ringRadius]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.025;
    }
    // Pulse beacons individually
    if (beaconsRef.current) {
      beaconsRef.current.children.forEach((child, i) => {
        const b = buildings[i];
        if (!b) return;
        const pulse =
          0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.4 + b.beaconSeed));
        (child as THREE.Mesh).scale.setScalar(0.8 + pulse * 0.6);
        const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
        if (mat) (mat as any).opacity = 0.6 + pulse * 0.4;
      });
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, -1.3, 0]}
      rotation={[Math.PI * 0.05, 0, 0]}
    >
      {/* Glass platform */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <ringGeometry args={[ringRadius - 0.5, ringRadius + 0.5, 128]} />
        <meshBasicMaterial
          color="#1E3A6D"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Inner emissive ring of platform */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]}>
        <ringGeometry args={[ringRadius - 0.04, ringRadius + 0.04, 256]} />
        <meshBasicMaterial
          color="#F4A024"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Building bodies — clean architectural silhouettes */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos as any}>
          {/* Main mass */}
          <mesh>
            <boxGeometry args={b.size as any} />
            <meshStandardMaterial
              color={b.color}
              metalness={0.92}
              roughness={0.32}
              emissive={b.crownColor}
              emissiveIntensity={0.04}
            />
          </mesh>

          {/* Glowing crown / top edge */}
          <mesh position={[0, b.size[1] / 2 + 0.02, 0]}>
            <boxGeometry args={[b.size[0] * 0.6, 0.035, b.size[2] * 0.6]} />
            <meshBasicMaterial color={b.crownColor} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Beacons — small pulsing lights on top of each building */}
      <group ref={beaconsRef}>
        {buildings.map((b, i) => (
          <mesh
            key={`b-${i}`}
            position={[b.pos[0], b.pos[1] + b.size[1] / 2 + 0.1, b.pos[2]]}
          >
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial
              color={b.beaconColor}
              transparent
              opacity={1}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
