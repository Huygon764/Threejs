"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useControls } from "leva";
import { OrbitControls, useGLTF, Center, Environment } from "@react-three/drei";
import ExampleLayout from "@/components/ExampleLayout";

// Dung free GLTF model tu KhronosGroup samples
const MODEL_URL =
  "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DamagedHelmet/glTF-Binary/DamagedHelmet.glb";

// Component load va hien thi GLTF model
function Model() {
  const { scene } = useGLTF(MODEL_URL);

  const { scale, rotationY } = useControls({
    scale: { value: 2, min: 0.5, max: 5, step: 0.1 },
    rotationY: { value: 0, min: -Math.PI, max: Math.PI, step: 0.01 },
  });

  return (
    <Center>
      <primitive object={scene} scale={scale} rotation-y={rotationY} />
    </Center>
  );
}

// Loading fallback: hien thi wireframe sphere khi dang load model
function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial wireframe color="#666" />
    </mesh>
  );
}

export default function LoadModelPage() {
  return (
    <ExampleLayout title="06 - Load Model">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        {/* Suspense de hien thi fallback khi model dang load */}
        <Suspense fallback={<LoadingFallback />}>
          <Model />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
