"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  Vignette,
} from "@react-three/postprocessing";
import { KernelSize } from "postprocessing";
import { useRef, Suspense, useEffect } from "react";
import * as THREE from "three";
import { SunCore } from "./SunCore";
import { OrbitRing } from "./OrbitRing";
import { Particles } from "./Particles";
import { Buildings } from "./Buildings";
import { Starfield } from "./Starfield";
import { Nebula } from "./Nebula";

/**
 * SolarScene — the cinematic 3D centerpiece.
 *
 * Layered stack (back to front):
 *   1. Nebula           — fractal-noise gas cloud sphere
 *   2. Starfield        — twinkling distant stars
 *   3. EnergyWaves      — pulsing shockwaves emitted by the sun
 *   4. SunCore          — shader-driven plasma sun + corona + flares
 *   5. OrbitRings       — tilted rings with comet-trailed satellites
 *   6. Particles        — ambient cosmic dust
 *   7. Buildings        — futuristic skyline ring
 *
 * Camera responds to (a) mouse parallax and (b) scroll position
 * (CameraRig dollys closer to sun + tilts as the user scrolls down).
 */

function CameraRig() {
  const { camera, mouse } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max = window.innerHeight * 1.4;
      scrollProgress.current = Math.min(1, window.scrollY / max);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame(() => {
    const sp = scrollProgress.current;
    // Base position dollies from z=8 → z=4 as user scrolls past hero
    const baseZ = 8 - sp * 4;
    const baseY = sp * 0.8;
    const baseX = 0;

    // Add mouse parallax on top
    const targetX = baseX + mouse.x * 0.6;
    const targetY = baseY + mouse.y * 0.4;
    const targetZ = baseZ;

    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(target.current);
  });

  return null;
}

interface SolarSceneProps {
  className?: string;
  intensity?: "full" | "subtle";
}

export function SolarScene({ className, intensity = "full" }: SolarSceneProps) {
  const isFull = intensity === "full";

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8], fov: 55 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <color attach="background" args={["#FBF5E6"]} />
        <fog attach="fog" args={["#FDF9EE", 14, 38]} />

        <Suspense fallback={null}>
          <ambientLight intensity={0.65} color="#FFF6E0" />
          <pointLight position={[10, 10, 10]} intensity={0.7} color="#F4A024" />
          <pointLight position={[-10, -10, 5]} intensity={0.35} color="#1E3A6D" />

          {/* Background layers */}
          <Nebula />
          <Starfield count={isFull ? 4500 : 1800} radius={60} />

          {/* Sun (energy shockwave rings removed for a calmer scene) */}
          <SunCore />

          {/* Orbit Rings — only the white and navy outer rings remain.
              Orange ring + energy waves were removed. */}
          <OrbitRing
            radius={5.0}
            tilt={-0.12}
            yaw={0.3}
            rotationSpeed={-0.18}
            color="#F8F8F8"
            satelliteSize={0.055}
            satellitePhase={4.5}
            satelliteColor="#F8F8F8"
          />
          <OrbitRing
            radius={6.0}
            tilt={0.32}
            yaw={-0.08}
            rotationSpeed={0.13}
            color="#1E3A6D"
            satelliteSize={0.07}
            satellitePhase={2.2}
            satelliteColor="#F8F8F8"
          />

          {/* Skyline + cosmic dust */}
          {isFull && <Buildings count={28} ringRadius={6.8} />}
          <Particles count={isFull ? 1800 : 900} radius={14} />

          <CameraRig />

          <EffectComposer multisampling={4}>
            <Bloom
              intensity={isFull ? 0.55 : 0.4}
              kernelSize={KernelSize.LARGE}
              luminanceThreshold={0.55}
              luminanceSmoothing={0.6}
              mipmapBlur
            />
            {/* Softer warm vignette so the cream sky doesn't get darkened */}
            <Vignette eskil={false} offset={0.35} darkness={0.25} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
