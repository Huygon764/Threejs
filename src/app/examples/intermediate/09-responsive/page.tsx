"use client";

import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useControls } from "leva";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Component hien thi kich thuoc hien tai cua viewport
function ViewportInfo() {
  // useThree() cho phep truy cap vao Three.js renderer, camera, viewport
  const { viewport } = useThree();

  return (
    <Text position={[0, 3, 0]} fontSize={0.3} color="white">
      {`Viewport: ${viewport.width.toFixed(1)} x ${viewport.height.toFixed(1)}`}
    </Text>
  );
}

// Object tu dong scale theo viewport width
function ResponsiveObject() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { viewport } = useThree();

  const { adaptiveScale } = useControls({
    adaptiveScale: { value: true, label: "Adaptive Scale" },
  });

  // Scale object tuong ung voi viewport, min 0.5 max 2
  const scale = adaptiveScale
    ? Math.max(0.5, Math.min(2, viewport.width / 8))
    : 1;

  useFrame((_, delta) => {
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <mesh ref={meshRef} scale={scale}>
      <torusKnotGeometry args={[1, 0.4, 128, 32]} />
      <meshStandardMaterial color="#ff6644" metalness={0.3} roughness={0.4} />
    </mesh>
  );
}

// Responsive grid: so luong object thay doi theo viewport
function ResponsiveGrid() {
  const { viewport } = useThree();
  const count = Math.max(2, Math.floor(viewport.width / 3));

  const items = [];
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 2.5;
    items.push(
      <mesh key={i} position={[x, -2, 0]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color={`hsl(${(i / count) * 360}, 70%, 60%)`} />
      </mesh>
    );
  }

  return <>{items}</>;
}

export default function ResponsivePage() {
  return (
    <ExampleLayout title="09 - Responsive Scene">
      {/* Canvas cua R3F tu dong responsive: resize renderer theo parent container */}
      <Canvas camera={{ position: [0, 0, 8] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <ViewportInfo />
        <ResponsiveObject />
        <ResponsiveGrid />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
