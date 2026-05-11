"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarfieldProps {
  count?: number;
  radius?: number;
}

/**
 * Starfield — distant pinpoint stars with per-star twinkling computed in
 * the vertex shader (sub-pixel pulsing on size + brightness). Uses additive
 * blending so brighter stars naturally bloom through the post-processing.
 */
export function Starfield({ count = 4500, radius = 60 }: StarfieldProps) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors, sizes, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    // Daytime palette — warm bronze + deep navy specks so they read as
    // floating dust motes against the cream sky (not additive white stars).
    const palette = [
      new THREE.Color("#7A4F0E"),
      new THREE.Color("#B8770F"),
      new THREE.Color("#1E3A6D"),
      new THREE.Color("#C7541C"),
      new THREE.Color("#0B1A36"),
    ];

    for (let i = 0; i < count; i++) {
      // Distribute on far spherical shell
      const r = radius * (0.7 + Math.random() * 0.6);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      const intensity = 0.5 + Math.random() * 0.7;
      colors[i * 3] = c.r * intensity;
      colors[i * 3 + 1] = c.g * intensity;
      colors[i * 3 + 2] = c.b * intensity;

      // Power-law size distribution → a few bright stars, many faint
      const u = Math.random();
      sizes[i] = 0.1 + Math.pow(u, 4) * 1.6;
      seeds[i] = Math.random() * 1000;
    }

    return { positions, colors, sizes, seeds };
  }, [count, radius]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.005;
    }
  });

  return (
    <points ref={ref} frustumCulled={false}>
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
        <bufferAttribute
          attach="attributes-aSize"
          args={[sizes, 1]}
          count={count}
        />
        <bufferAttribute
          attach="attributes-aSeed"
          args={[seeds, 1]}
          count={count}
        />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        vertexShader={vertex}
        fragmentShader={fragment}
        vertexColors
      />
    </points>
  );
}

const vertex = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    vColor = color;
    float t = uTime * (0.6 + fract(aSeed * 0.137) * 1.4) + aSeed;
    float twinkle = 0.5 + 0.5 * sin(t);
    twinkle = pow(twinkle, 1.8);
    vTwinkle = twinkle;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * (180.0 / -mvPosition.z) * uPixelRatio * (0.6 + 0.4 * twinkle);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vTwinkle;
  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    float core = smoothstep(0.5, 0.0, dist);
    // Normal blending on a light sky — modulate alpha (not just color)
    // so motes twinkle in and out instead of being permanent dark dots.
    float alpha = core * (0.18 + 0.55 * vTwinkle);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;
