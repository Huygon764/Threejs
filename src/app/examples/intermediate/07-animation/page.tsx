"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useControls } from "leva";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Animate object bang useFrame: position, rotation, scale thay doi theo thoi gian
function AnimatedObject() {
  const meshRef = useRef<THREE.Mesh>(null!);

  const { animPosition, animRotation, animScale, speed, amplitude } =
    useControls({
      animPosition: { value: true, label: "Animate Position" },
      animRotation: { value: true, label: "Animate Rotation" },
      animScale: { value: false, label: "Animate Scale" },
      speed: { value: 1, min: 0.1, max: 5, step: 0.1 },
      amplitude: { value: 2, min: 0.5, max: 5, step: 0.1 },
    });

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    const mesh = meshRef.current;

    // Position: di chuyen theo hinh sin tren truc X va Y
    if (animPosition) {
      mesh.position.x = Math.sin(t) * amplitude;
      mesh.position.y = Math.cos(t * 0.7) * amplitude * 0.5;
    } else {
      mesh.position.set(0, 0, 0);
    }

    // Rotation: xoay lien tuc
    if (animRotation) {
      mesh.rotation.x = t * 0.5;
      mesh.rotation.z = t * 0.3;
    }

    // Scale: phong to thu nho theo sin
    if (animScale) {
      const s = 1 + Math.sin(t * 2) * 0.3;
      mesh.scale.set(s, s, s);
    } else {
      mesh.scale.set(1, 1, 1);
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[0.8, 0.3, 128, 16]} />
      <meshStandardMaterial color="#ff4488" metalness={0.5} roughness={0.2} />
    </mesh>
  );
}

export default function AnimationPage() {
  return (
    <ExampleLayout title="07 - Animation">
      <Canvas camera={{ position: [5, 3, 5] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <AnimatedObject />
        <gridHelper args={[10, 10, "#444", "#222"]} />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
