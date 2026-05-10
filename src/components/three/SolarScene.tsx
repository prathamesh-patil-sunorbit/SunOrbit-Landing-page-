"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { BlendFunction, KernelSize } from "postprocessing";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { SunCore } from "./SunCore";
import { OrbitRing } from "./OrbitRing";
import { Particles } from "./Particles";
import { Buildings } from "./Buildings";

/**
 * SolarScene — the cinematic 3D centerpiece. A glowing sun surrounded by
 * orbital rings with traveling satellites, ambient cosmic particles, and
 * a faint floating skyline. Camera responds to mouse for parallax depth.
 */

function CameraRig() {
  const { camera, mouse } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    // Smooth parallax based on mouse position
    const targetX = mouse.x * 0.6;
    const targetY = mouse.y * 0.4;
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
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
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#050816"]} />
        <fog attach="fog" args={["#050816", 12, 28]} />

        <Suspense fallback={null}>
          <ambientLight intensity={0.15} color="#1E3A6D" />
          <pointLight position={[10, 10, 10]} intensity={0.4} color="#F4A024" />
          <pointLight position={[-10, -10, 5]} intensity={0.3} color="#1E3A6D" />

          <SunCore />

          {/* Orbit Rings */}
          <OrbitRing
            radius={2.4}
            tilt={0.15}
            rotationSpeed={0.45}
            color="#F4A024"
            satelliteSize={0.08}
            satellitePhase={0}
            satelliteColor="#FFD27A"
          />
          <OrbitRing
            radius={3.3}
            tilt={-0.25}
            rotationSpeed={-0.32}
            color="#1E3A6D"
            satelliteSize={0.1}
            satellitePhase={1.5}
            satelliteColor="#F4A024"
          />
          <OrbitRing
            radius={4.2}
            tilt={0.4}
            rotationSpeed={0.22}
            color="#F4A024"
            satelliteSize={0.07}
            satellitePhase={3.0}
            satelliteColor="#F8F8F8"
          />
          <OrbitRing
            radius={5.0}
            tilt={-0.1}
            rotationSpeed={-0.18}
            color="#F8F8F8"
            satelliteSize={0.09}
            satellitePhase={4.5}
            satelliteColor="#F4A024"
          />
          <OrbitRing
            radius={6.0}
            tilt={0.3}
            rotationSpeed={0.13}
            color="#1E3A6D"
            satelliteSize={0.12}
            satellitePhase={2.2}
            satelliteColor="#FFD27A"
          />

          {isFull && <Buildings count={28} ringRadius={6.8} />}

          <Particles count={isFull ? 1800 : 900} radius={14} />

          <CameraRig />

          <EffectComposer multisampling={0}>
            <Bloom
              intensity={isFull ? 1.2 : 0.8}
              kernelSize={KernelSize.LARGE}
              luminanceThreshold={0.18}
              luminanceSmoothing={0.6}
              mipmapBlur
            />
            <ChromaticAberration
              offset={[0.0006, 0.0006] as any}
              radialModulation={false}
              modulationOffset={0}
              blendFunction={BlendFunction.NORMAL}
            />
            <Vignette eskil={false} offset={0.2} darkness={0.85} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
