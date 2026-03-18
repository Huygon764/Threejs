"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { useControls } from "leva";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Snow particles: roi tu tren xuong, reset khi cham dat
function SnowParticles() {
  const pointsRef = useRef<THREE.Points>(null!);

  const { count, size, speed, color, spread } = useControls("Snow", {
    count: { value: 2000, min: 100, max: 10000, step: 100 },
    size: { value: 0.05, min: 0.01, max: 0.2, step: 0.01 },
    speed: { value: 1, min: 0.1, max: 5, step: 0.1 },
    color: "#ffffff",
    spread: { value: 10, min: 5, max: 30, step: 1 },
  });

  // Tao vi tri random cho particles
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = Math.random() * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return pos;
  }, [count, spread]);

  useFrame((_, delta) => {
    const posArray = pointsRef.current.geometry.attributes.position
      .array as Float32Array;

    // Moi frame: di chuyen particles xuong, reset khi < -1
    for (let i = 0; i < posArray.length / 3; i++) {
      posArray[i * 3 + 1] -= delta * speed * (0.5 + Math.random() * 0.5);
      // Them chut chuyen dong ngang (gio)
      posArray[i * 3] += Math.sin(Date.now() * 0.001 + i) * 0.001;

      if (posArray[i * 3 + 1] < -1) {
        posArray[i * 3 + 1] = 10;
        posArray[i * 3] = (Math.random() - 0.5) * spread;
        posArray[i * 3 + 2] = (Math.random() - 0.5) * spread;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={0.8} />
    </points>
  );
}

// Star field: particles co dinh tao hieu ung bau troi sao
function StarField() {
  const { starCount, starSize, starColor } = useControls("Stars", {
    starCount: { value: 500, min: 100, max: 5000, step: 100 },
    starSize: { value: 0.08, min: 0.01, max: 0.3, step: 0.01 },
    starColor: "#ffcc88",
  });

  const positions = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      // Phan bo tren mat cau lon bao quanh scene
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 15 + Math.random() * 10;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [starCount]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={starSize} color={starColor} />
    </points>
  );
}

export default function ParticlesPage() {
  return (
    <ExampleLayout title="11 - Particles">
      <Canvas camera={{ position: [0, 5, 10] }}>
        <ambientLight intensity={0.2} />
        <SnowParticles />
        <StarField />
        {/* Floor de thay tuyet roi */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
