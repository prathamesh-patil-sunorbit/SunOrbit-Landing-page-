"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OrbitRingProps {
  radius: number;
  tilt?: number;
  rotationSpeed?: number;
  color?: string;
  thickness?: number;
  particleCount?: number;
  satelliteSize?: number;
  satellitePhase?: number;
  satelliteColor?: string;
}

/**
 * OrbitRing — a single tilted orbit ring with a glowing satellite that
 * travels along it. The ring itself is a thin TorusGeometry rendered with
 * an additive shader for soft luminescence.
 */
export function OrbitRing({
  radius,
  tilt = 0,
  rotationSpeed = 0.2,
  color = "#F4A024",
  thickness = 0.01,
  satelliteSize = 0.07,
  satellitePhase = 0,
  satelliteColor = "#F4A024",
}: OrbitRingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const satelliteRef = useRef<THREE.Group>(null);
  const trailRef = useRef<THREE.Mesh>(null);

  const colorObj = useMemo(() => new THREE.Color(color), [color]);
  const satColorObj = useMemo(
    () => new THREE.Color(satelliteColor),
    [satelliteColor]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.z = t * rotationSpeed * 0.15;
    }
    if (satelliteRef.current) {
      const angle = t * rotationSpeed + satellitePhase;
      satelliteRef.current.position.x = Math.cos(angle) * radius;
      satelliteRef.current.position.y = Math.sin(angle) * radius;
    }
    if (trailRef.current) {
      const angle = t * rotationSpeed + satellitePhase - 0.25;
      trailRef.current.position.x = Math.cos(angle) * radius;
      trailRef.current.position.y = Math.sin(angle) * radius;
    }
  });

  return (
    <group rotation={[tilt, 0, 0]}>
      <group ref={groupRef}>
        {/* Ring geometry */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, thickness, 16, 256]} />
          <meshBasicMaterial
            color={colorObj}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Faint inner halo ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, thickness * 4, 16, 256]} />
          <meshBasicMaterial
            color={colorObj}
            transparent
            opacity={0.06}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Trailing soft glow */}
        <mesh ref={trailRef}>
          <sphereGeometry args={[satelliteSize * 1.4, 16, 16]} />
          <meshBasicMaterial
            color={satColorObj}
            transparent
            opacity={0.25}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Satellite (with built-in halo via group) */}
        <group ref={satelliteRef}>
          <mesh>
            <sphereGeometry args={[satelliteSize, 24, 24]} />
            <meshBasicMaterial color={satColorObj} />
          </mesh>
          <mesh>
            <sphereGeometry args={[satelliteSize * 2.4, 16, 16]} />
            <meshBasicMaterial
              color={satColorObj}
              transparent
              opacity={0.18}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
