"use client";

import { Canvas } from "@react-three/fiber";
import { useRef } from "react";
import { useControls, button } from "leva";
import { OrbitControls } from "@react-three/drei";
import ExampleLayout from "@/components/ExampleLayout";
import type { OrbitControls as OrbitControlsType } from "three-stdlib";

function Scene() {
  const controlsRef = useRef<OrbitControlsType>(null!);

  // Leva controls cho camera behavior
  const { autoRotate, autoRotateSpeed, enableDamping, enableZoom, enablePan } =
    useControls({
      autoRotate: false,
      autoRotateSpeed: { value: 2, min: 0.5, max: 10, step: 0.5 },
      enableDamping: true,
      enableZoom: true,
      enablePan: true,
      // Button reset camera ve vi tri ban dau
      "Reset Camera": button(() => {
        controlsRef.current.reset();
      }),
    });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* Cac object de navigate quanh scene */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#4488ff" />
      </mesh>
      <mesh position={[3, 0.5, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#ff4444" />
      </mesh>
      <mesh position={[-3, 0.5, 0]}>
        <coneGeometry args={[0.8, 1.5, 32]} />
        <meshStandardMaterial color="#44ff44" />
      </mesh>
      <mesh position={[0, 0.5, 3]}>
        <torusGeometry args={[0.6, 0.25, 16, 100]} />
        <meshStandardMaterial color="#ffaa44" />
      </mesh>

      <gridHelper args={[10, 10, "#444", "#222"]} />

      {/* OrbitControls: chuot trai = rotate, chuot phai = pan, scroll = zoom */}
      <OrbitControls
        ref={controlsRef}
        autoRotate={autoRotate}
        autoRotateSpeed={autoRotateSpeed}
        enableDamping={enableDamping}
        enableZoom={enableZoom}
        enablePan={enablePan}
        maxPolarAngle={Math.PI / 1.5}
        minDistance={2}
        maxDistance={20}
      />
    </>
  );
}

export default function CameraControlsPage() {
  return (
    <ExampleLayout title="08 - Camera Controls">
      <Canvas camera={{ position: [5, 5, 5] }}>
        <Scene />
      </Canvas>
    </ExampleLayout>
  );
}
