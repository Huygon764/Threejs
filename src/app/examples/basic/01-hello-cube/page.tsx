"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useControls } from "leva";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Cube component: xoay lien tuc, mau sac va toc do dieu khien bang Leva
function SpinningCube() {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Leva controls: cho phep thay doi mau va toc do xoay realtime
  const { color, speedX, speedY } = useControls({
    color: "#ff6030",
    speedX: { value: 1, min: 0, max: 10, step: 0.1 },
    speedY: { value: 1, min: 0, max: 10, step: 0.1 },
  });

  // useFrame chay moi frame (~60fps), dung de update rotation
  useFrame((_, delta) => {
    meshRef.current.rotation.x += delta * speedX;
    meshRef.current.rotation.y += delta * speedY;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

export default function HelloCubePage() {
  return (
    <ExampleLayout title="01 - Hello Cube">
      <Canvas camera={{ position: [3, 3, 3] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <SpinningCube />
      </Canvas>
    </ExampleLayout>
  );
}
