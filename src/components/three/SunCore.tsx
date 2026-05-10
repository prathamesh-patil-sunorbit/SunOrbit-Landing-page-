"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * SunCore — a glowing animated sun with shader-based plasma surface and
 * a soft additive corona. This is the visual heart of the SunOrbit brand.
 */
export function SunCore() {
  const sunRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorCore: { value: new THREE.Color("#FFD27A") },
      uColorMid: { value: new THREE.Color("#F4A024") },
      uColorEdge: { value: new THREE.Color("#1E3A6D") },
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    uniforms.uTime.value = t;
    if (sunRef.current) {
      sunRef.current.rotation.y = t * 0.05;
      sunRef.current.rotation.x = Math.sin(t * 0.2) * 0.06;
    }
    if (coronaRef.current) {
      coronaRef.current.rotation.z = t * 0.03;
      const s = 1 + Math.sin(t * 1.4) * 0.02;
      coronaRef.current.scale.setScalar(s);
    }
    if (glowRef.current) {
      const s = 1 + Math.sin(t * 0.8) * 0.03;
      glowRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      {/* Outer soft glow billboard */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[2.6, 32, 32]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={glowVertex}
          fragmentShader={glowFragment}
        />
      </mesh>

      {/* Corona */}
      <mesh ref={coronaRef}>
        <sphereGeometry args={[1.55, 64, 64]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          uniforms={uniforms}
          vertexShader={coronaVertex}
          fragmentShader={coronaFragment}
        />
      </mesh>

      {/* Sun body */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.2, 128, 128]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={sunVertex}
          fragmentShader={sunFragment}
        />
      </mesh>

      {/* Central point light */}
      <pointLight color="#F4A024" intensity={3} distance={20} />
    </group>
  );
}

/* -------------------- Shaders -------------------- */

const sunVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Simple noise (no external libs)
const noiseGLSL = /* glsl */ `
  vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
  vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
`;

const sunFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  uniform float uTime;
  uniform vec3 uColorCore;
  uniform vec3 uColorMid;
  uniform vec3 uColorEdge;
  ${noiseGLSL}
  void main(){
    float n = snoise(vPos * 1.7 + vec3(uTime * 0.25));
    float n2 = snoise(vPos * 4.0 - vec3(uTime * 0.4));
    float plasma = 0.6 + 0.4 * (n * 0.6 + n2 * 0.4);

    // Fresnel rim
    vec3 viewDir = normalize(-vPos);
    float rim = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.5);

    vec3 col = mix(uColorMid, uColorCore, plasma);
    col = mix(col, uColorCore * 1.3, plasma * plasma);
    col += rim * uColorMid * 1.2;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const coronaVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  void main(){
    vNormal = normalize(normalMatrix * normal);
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const coronaFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  uniform float uTime;
  uniform vec3 uColorMid;
  uniform vec3 uColorCore;
  ${noiseGLSL}
  void main(){
    float n = snoise(normalize(vPos) * 3.0 + vec3(uTime * 0.3));
    float intensity = pow(0.85 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 2.0);
    intensity *= 0.7 + 0.3 * n;
    vec3 col = mix(uColorMid, uColorCore, intensity);
    gl_FragColor = vec4(col, intensity * 0.9);
  }
`;

const glowVertex = /* glsl */ `
  varying vec3 vNormal;
  void main(){
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const glowFragment = /* glsl */ `
  varying vec3 vNormal;
  uniform vec3 uColorMid;
  void main(){
    float intensity = pow(0.7 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 2.0);
    gl_FragColor = vec4(uColorMid, intensity * 0.45);
  }
`;
