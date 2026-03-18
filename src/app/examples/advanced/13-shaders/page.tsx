"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { useControls } from "leva";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Vertex shader: bien dang geometry theo song sin (wave effect)
const vertexShader = `
  uniform float uTime;
  uniform float uAmplitude;
  uniform float uFrequency;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Tao song sin theo x va z, thay doi theo thoi gian
    float elevation = sin(pos.x * uFrequency + uTime) * uAmplitude
                    + sin(pos.z * uFrequency * 0.8 + uTime * 0.7) * uAmplitude * 0.5;
    pos.y += elevation;
    vElevation = elevation;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Fragment shader: to mau gradient dua tren UV va elevation
const fragmentShader = `
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    // Mix 2 mau dua tren vi tri Y (elevation) cua vertex
    float mixStrength = (vElevation + 0.5) * 0.5 + 0.25;
    vec3 color = mix(uColor1, uColor2, mixStrength);
    // Them chut variation theo UV
    color += 0.05 * sin(vUv.x * 20.0 + uTime);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function WavePlane() {
  const meshRef = useRef<THREE.Mesh>(null!);

  const { amplitude, frequency, speed, color1, color2 } = useControls(
    "Wave Shader",
    {
      amplitude: { value: 0.3, min: 0, max: 1, step: 0.01 },
      frequency: { value: 3, min: 0.5, max: 10, step: 0.1 },
      speed: { value: 1, min: 0.1, max: 5, step: 0.1 },
      color1: "#1a0a4e",
      color2: "#ff6644",
    }
  );

  // Uniforms truyen vao shader, update moi frame
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmplitude: { value: amplitude },
      uFrequency: { value: frequency },
      uColor1: { value: new THREE.Color(color1) },
      uColor2: { value: new THREE.Color(color2) },
    }),
    []
  );

  useFrame(({ clock }) => {
    const mat = meshRef.current.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value = clock.getElapsedTime() * speed;
    mat.uniforms.uAmplitude.value = amplitude;
    mat.uniforms.uFrequency.value = frequency;
    mat.uniforms.uColor1.value.set(color1);
    mat.uniforms.uColor2.value.set(color2);
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 4, 0, 0]}>
      {/* PlaneGeometry voi nhieu segments de wave muo't */}
      <planeGeometry args={[8, 8, 128, 128]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Gradient sphere dung custom shader
const gradientVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const gradientFragmentShader = `
  uniform vec3 uTopColor;
  uniform vec3 uBottomColor;
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    // Gradient tu duoi len tren dua tren normal.y
    float t = vNormal.y * 0.5 + 0.5;
    vec3 color = mix(uBottomColor, uTopColor, t);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function GradientSphere() {
  const { topColor, bottomColor } = useControls("Gradient Sphere", {
    topColor: "#ff8800",
    bottomColor: "#4400aa",
  });

  const uniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color(topColor) },
      uBottomColor: { value: new THREE.Color(bottomColor) },
    }),
    []
  );

  useFrame(() => {
    uniforms.uTopColor.value.set(topColor);
    uniforms.uBottomColor.value.set(bottomColor);
  });

  return (
    <mesh position={[4, 1, 0]}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        vertexShader={gradientVertexShader}
        fragmentShader={gradientFragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function ShadersPage() {
  return (
    <ExampleLayout title="13 - Shaders">
      <Canvas camera={{ position: [5, 5, 5] }}>
        <WavePlane />
        <GradientSphere />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
