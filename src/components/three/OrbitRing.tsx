"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OrbitRingProps {
  radius: number;
  tilt?: number;
  yaw?: number;
  rotationSpeed?: number;
  color?: string;
  thickness?: number;
  satelliteSize?: number;
  satellitePhase?: number;
  satelliteColor?: string;
}

/**
 * OrbitRing — a single tilted orbit ring with a small clean glowing
 * satellite traveling along it. No trails, no big halos — minimal and
 * elegant. The ring itself is a thin TorusGeometry rendered with an
 * additive material for soft luminescence.
 */
export function OrbitRing({
  radius,
  tilt = 0,
  yaw = 0,
  rotationSpeed = 0.2,
  color = "#F4A024",
  thickness = 0.01,
  satelliteSize = 0.07,
  satellitePhase = 0,
  satelliteColor = "#F4A024",
}: OrbitRingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const satelliteRef = useRef<THREE.Mesh>(null);

  const colorObj = useMemo(() => new THREE.Color(color), [color]);
  const satColorObj = useMemo(
    () => new THREE.Color(satelliteColor),
    [satelliteColor]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.z = t * rotationSpeed * 0.12;
    }

    // Satellite travels along the ring with very subtle bobbing
    const angle = t * rotationSpeed + satellitePhase;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const z = Math.sin(t * 0.3 + satellitePhase) * 0.05;

    if (satelliteRef.current) {
      satelliteRef.current.position.set(x, y, z);
    }
  });

  return (
    <group rotation={[tilt, yaw, 0]}>
      <group ref={groupRef}>
        {/* Main glowing ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, thickness, 16, 256]} />
          <meshBasicMaterial
            color={colorObj}
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Faint inner halo ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, thickness * 4, 16, 256]} />
          <meshBasicMaterial
            color={colorObj}
            transparent
            opacity={0.05}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Small clean satellite dot */}
        <mesh ref={satelliteRef}>
          <sphereGeometry args={[satelliteSize, 24, 24]} />
          <meshBasicMaterial color={satColorObj} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
