"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useControls } from "leva";
import { OrbitControls, Environment, MeshReflectorMaterial } from "@react-three/drei";
import ExampleLayout from "@/components/ExampleLayout";

function ReflectiveObjects() {
  const { metalness, roughness, envIntensity } = useControls("Material", {
    metalness: { value: 1, min: 0, max: 1, step: 0.01 },
    roughness: { value: 0.05, min: 0, max: 1, step: 0.01 },
    envIntensity: { value: 1, min: 0, max: 3, step: 0.1 },
  });

  return (
    <>
      {/* Sphere phan chieu environment map */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={metalness}
          roughness={roughness}
          envMapIntensity={envIntensity}
        />
      </mesh>
      {/* TorusKnot de thay reflection tren be mat phuc tap */}
      <mesh position={[3, 1, 0]}>
        <torusKnotGeometry args={[0.7, 0.25, 128, 32]} />
        <meshStandardMaterial
          color="#ff4444"
          metalness={metalness}
          roughness={roughness}
          envMapIntensity={envIntensity}
        />
      </mesh>
      <mesh position={[-3, 1, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial
          color="#4488ff"
          metalness={metalness}
          roughness={roughness}
          envMapIntensity={envIntensity}
        />
      </mesh>
    </>
  );
}

// Floor phan chieu (mirror effect)
function ReflectiveFloor() {
  const { floorMirror, floorBlur } = useControls("Floor", {
    floorMirror: { value: 0.75, min: 0, max: 1, step: 0.05 },
    floorBlur: { value: 0.5, min: 0, max: 2, step: 0.1 },
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[30, 30]} />
      <MeshReflectorMaterial
        mirror={floorMirror}
        blur={[floorBlur * 256, floorBlur * 256]}
        resolution={512}
        mixBlur={1}
        color="#222"
        metalness={0.5}
        roughness={0.5}
      />
    </mesh>
  );
}

function EnvironmentScene() {
  // Drei cung cap nhieu preset environment: city, sunset, forest, etc.
  const { preset, background } = useControls("Environment", {
    preset: {
      value: "city",
      options: [
        "apartment",
        "city",
        "dawn",
        "forest",
        "lobby",
        "night",
        "park",
        "studio",
        "sunset",
        "warehouse",
      ],
    },
    background: true,
  });

  return (
    <Environment
      preset={preset as "city"}
      background={background}
    />
  );
}

export default function EnvironmentPage() {
  return (
    <ExampleLayout title="14 - Environment">
      <Canvas camera={{ position: [6, 3, 6] }}>
        <Suspense fallback={null}>
          <EnvironmentScene />
          <ReflectiveObjects />
          <ReflectiveFloor />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
