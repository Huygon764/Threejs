"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useControls } from "leva";
import { OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Object phat sang (emissive) de test bloom effect
function GlowingObjects() {
  const group = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.2;
  });

  return (
    <group ref={group}>
      {/* Sphere phat sang - bloom se lam no toa sang */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color="#ff4400"
          emissive="#ff4400"
          emissiveIntensity={2}
        />
      </mesh>
      <mesh position={[2.5, 0.5, 0]}>
        <torusGeometry args={[0.6, 0.2, 16, 100]} />
        <meshStandardMaterial
          color="#00aaff"
          emissive="#00aaff"
          emissiveIntensity={1.5}
        />
      </mesh>
      <mesh position={[-2.5, 0.5, 0]}>
        <octahedronGeometry args={[0.8]} />
        <meshStandardMaterial
          color="#44ff44"
          emissive="#44ff44"
          emissiveIntensity={1.5}
        />
      </mesh>
      {/* Object khong phat sang de so sanh */}
      <mesh position={[0, 0.5, 2.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#888888" metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function PostProcessingEffects() {
  const bloom = useControls("Bloom", {
    enabled: true,
    intensity: { value: 1.5, min: 0, max: 5, step: 0.1 },
    luminanceThreshold: { value: 0.4, min: 0, max: 1, step: 0.01 },
    luminanceSmoothing: { value: 0.9, min: 0, max: 1, step: 0.01 },
  });

  const vignette = useControls("Vignette", {
    enabled: true,
    offset: { value: 0.3, min: 0, max: 1, step: 0.05 },
    darkness: { value: 0.7, min: 0, max: 1, step: 0.05 },
  });

  const chromatic = useControls("Chromatic Aberration", {
    enabled: false,
    offsetX: { value: 0.005, min: 0, max: 0.02, step: 0.001 },
    offsetY: { value: 0.005, min: 0, max: 0.02, step: 0.001 },
  });

  // Render cac effect vao array, EffectComposer can children la Element
  const effects: React.JSX.Element[] = [];

  if (bloom.enabled) {
    effects.push(
      <Bloom
        key="bloom"
        intensity={bloom.intensity}
        luminanceThreshold={bloom.luminanceThreshold}
        luminanceSmoothing={bloom.luminanceSmoothing}
      />
    );
  }
  if (vignette.enabled) {
    effects.push(
      <Vignette
        key="vignette"
        offset={vignette.offset}
        darkness={vignette.darkness}
        blendFunction={BlendFunction.NORMAL}
      />
    );
  }
  if (chromatic.enabled) {
    effects.push(
      <ChromaticAberration
        key="chromatic"
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(chromatic.offsetX, chromatic.offsetY)}
      />
    );
  }

  if (effects.length === 0) return null;

  return <EffectComposer>{effects}</EffectComposer>;
}

export default function PostProcessingPage() {
  return (
    <ExampleLayout title="12 - Post Processing">
      <Canvas camera={{ position: [5, 3, 5] }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <GlowingObjects />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <PostProcessingEffects />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
