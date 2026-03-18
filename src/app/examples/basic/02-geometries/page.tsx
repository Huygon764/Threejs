"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { useControls } from "leva";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import ExampleLayout from "@/components/ExampleLayout";

// Component hien thi geometry duoc chon, xoay cham
function GeometryDisplay() {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Leva: chon loai geometry va mau sac
  const { geometry, color, wireframe } = useControls({
    geometry: {
      value: "Box",
      options: ["Box", "Sphere", "Torus", "Cone", "Cylinder", "TorusKnot", "Dodecahedron"],
    },
    color: "#4488ff",
    wireframe: false,
  });

  useFrame((_, delta) => {
    meshRef.current.rotation.y += delta * 0.5;
  });

  // Render geometry tuong ung voi lua chon
  const renderGeometry = () => {
    switch (geometry) {
      case "Box":
        return <boxGeometry args={[2, 2, 2]} />;
      case "Sphere":
        return <sphereGeometry args={[1.5, 32, 32]} />;
      case "Torus":
        return <torusGeometry args={[1.2, 0.5, 16, 100]} />;
      case "Cone":
        return <coneGeometry args={[1.2, 2.5, 32]} />;
      case "Cylinder":
        return <cylinderGeometry args={[1, 1, 2.5, 32]} />;
      case "TorusKnot":
        return <torusKnotGeometry args={[1, 0.35, 100, 16]} />;
      case "Dodecahedron":
        return <dodecahedronGeometry args={[1.5]} />;
    }
  };

  return (
    <mesh ref={meshRef}>
      {renderGeometry()}
      <meshStandardMaterial color={color} wireframe={wireframe} />
    </mesh>
  );
}

export default function GeometriesPage() {
  return (
    <ExampleLayout title="02 - Geometries">
      <Canvas camera={{ position: [4, 3, 4] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <GeometryDisplay />
        <OrbitControls />
        {/* Grid helper de thay vi tri object trong khong gian */}
        <gridHelper args={[10, 10, "#444", "#222"]} />
      </Canvas>
    </ExampleLayout>
  );
}
