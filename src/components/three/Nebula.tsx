"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Nebula — large background sphere rendered from the inside with a 3D
 * fractal-noise shader to suggest a deep cosmic gas cloud. Provides depth
 * behind the starfield and sun.
 */
export function Nebula() {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      // Daylight atmosphere — warm haze (gold-tinted) with cool navy shadow
      // pockets and a cream base. Reads as soft cloud-light, not deep space.
      uColorA: { value: new THREE.Color("#FFD27A") },
      uColorB: { value: new THREE.Color("#F4A024") },
      uColorC: { value: new THREE.Color("#FBF5E6") },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.005;
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.002;
    }
  });

  return (
    <mesh ref={meshRef} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[80, 32, 32]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        side={THREE.BackSide}
        depthWrite={false}
        transparent
      />
    </mesh>
  );
}

const vertex = /* glsl */ `
  varying vec3 vPos;
  void main(){
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Cheap 3D fractal noise
const fragment = /* glsl */ `
  varying vec3 vPos;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x){
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p){
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main(){
    vec3 dir = normalize(vPos);
    vec3 q = dir * 1.6 + vec3(uTime * 0.02);
    float n = fbm(q);
    float n2 = fbm(q * 2.4 + 5.0);
    float density = smoothstep(0.4, 0.85, n + n2 * 0.3);

    // Distance-based vignette around the centre to keep stage clear
    float distFromCenter = pow(1.0 - abs(dir.z), 1.5);

    vec3 col = mix(uColorC, uColorA, density);
    col = mix(col, uColorB, smoothstep(0.7, 1.0, n2) * 0.45);

    // Softer alpha since we're now painting warm haze over a light sky
    float alpha = density * 0.42 * (0.45 + 0.55 * distFromCenter);

    gl_FragColor = vec4(col, alpha);
  }
`;
