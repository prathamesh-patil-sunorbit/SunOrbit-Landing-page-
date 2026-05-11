"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface EnergyWaveProps {
  count?: number;
  maxRadius?: number;
  duration?: number;
}

/**
 * EnergyWaves — concentric ring shockwaves that periodically emit from the
 * sun, expand outward, and fade. Implemented as a single instanced ring
 * geometry with a shader that drives radius, opacity and tilt over time.
 */
export function EnergyWaves({
  count = 4,
  maxRadius = 8,
  duration = 6,
}: EnergyWaveProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Stagger the wave starts so they emit one after another
  const offsets = useMemo(
    () => new Array(count).fill(0).map((_, i) => (i / count) * duration),
    [count, duration]
  );

  // Each wave gets a slight tilt for variety
  const tilts = useMemo(
    () =>
      new Array(count)
        .fill(0)
        .map(() => [
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.4,
        ] as [number, number, number]),
    [count]
  );

  // Pre-create per-instance materials list driven by main loop. We instead
  // animate transforms + use opacity via instance color trick.
  const opacityAttr = useMemo(
    () => new Float32Array(count).fill(1),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const local = ((t + offsets[i]) % duration) / duration; // 0..1
      const radius = 0.8 + local * maxRadius;
      const opacity = Math.max(0, 1 - local) * 0.6;

      dummy.position.set(0, 0, 0);
      dummy.rotation.set(
        Math.PI / 2 + tilts[i][0],
        tilts[i][1],
        tilts[i][2]
      );
      dummy.scale.set(radius, radius, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);

      // store opacity in instance color (R channel)
      meshRef.current.setColorAt(
        i,
        new THREE.Color(opacity, opacity, opacity)
      );
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor)
      meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      frustumCulled={false}
    >
      {/* Thin gold ring — normal blending so the shockwave stays saturated
          against the cream sky (additive would clamp to white). */}
      <ringGeometry args={[0.985, 1.0, 128]} />
      <meshBasicMaterial
        color="#F4A024"
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </instancedMesh>
  );
}
