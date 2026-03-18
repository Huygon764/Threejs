"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { useControls } from "leva";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Tao texture procedurally (khong can file anh ben ngoai)
function createCheckerTexture(color1: string, color2: string, size = 512): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const tileSize = size / 8;

  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? color1 : color2;
      ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// Tao normal map gia lap tu noise pattern
function createNoiseNormalMap(size = 512): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Normal map: RGB encode huong cua normal vector
      // (128, 128, 255) = flat normal, deviation tao bump effect
      const r = 128 + (Math.random() - 0.5) * 40;
      const g = 128 + (Math.random() - 0.5) * 40;
      const b = 230 + Math.random() * 25;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }

  return new THREE.CanvasTexture(canvas);
}

function TexturedCube() {
  const meshRef = useRef<THREE.Mesh>(null!);

  const { rotate, normalScale, repeatX, repeatY } = useControls({
    rotate: true,
    normalScale: { value: 0.5, min: 0, max: 2, step: 0.1 },
    repeatX: { value: 1, min: 1, max: 4, step: 1 },
    repeatY: { value: 1, min: 1, max: 4, step: 1 },
  });

  // useMemo de khong tao lai texture moi frame
  const colorMap = useMemo(() => {
    const tex = createCheckerTexture("#ff8844", "#884422");
    tex.repeat.set(repeatX, repeatY);
    return tex;
  }, [repeatX, repeatY]);

  const normalMap = useMemo(() => createNoiseNormalMap(), []);

  useFrame((_, delta) => {
    if (rotate) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshStandardMaterial
        map={colorMap}
        normalMap={normalMap}
        normalScale={new THREE.Vector2(normalScale, normalScale)}
        roughness={0.4}
        metalness={0.2}
      />
    </mesh>
  );
}

export default function TexturesPage() {
  return (
    <ExampleLayout title="05 - Textures">
      <Canvas camera={{ position: [3, 3, 3] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <TexturedCube />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
