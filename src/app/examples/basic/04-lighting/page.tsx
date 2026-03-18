"use client";

import { Canvas } from "@react-three/fiber";
import { useControls, folder } from "leva";
import { OrbitControls } from "@react-three/drei";
import ExampleLayout from "@/components/ExampleLayout";

// Scene voi nhieu loai light, moi loai co the toggle on/off
function LightingScene() {
  // Moi loai light co folder rieng trong Leva panel
  const ambient = useControls("Ambient Light", {
    enabled: true,
    intensity: { value: 0.3, min: 0, max: 2, step: 0.1 },
    color: "#ffffff",
  });

  const point = useControls("Point Light", {
    enabled: true,
    intensity: { value: 1, min: 0, max: 5, step: 0.1 },
    color: "#ff8844",
    position: folder({
      x: { value: 3, min: -10, max: 10 },
      y: { value: 3, min: -10, max: 10 },
      z: { value: 3, min: -10, max: 10 },
    }),
  });

  const directional = useControls("Directional Light", {
    enabled: true,
    intensity: { value: 1, min: 0, max: 5, step: 0.1 },
    color: "#ffffff",
  });

  const spot = useControls("Spot Light", {
    enabled: false,
    intensity: { value: 2, min: 0, max: 10, step: 0.1 },
    color: "#44aaff",
    angle: { value: 0.3, min: 0.1, max: 1, step: 0.05 },
  });

  return (
    <>
      {/* Toggle tung loai light */}
      {ambient.enabled && (
        <ambientLight intensity={ambient.intensity} color={ambient.color} />
      )}
      {point.enabled && (
        <pointLight
          position={[point.x, point.y, point.z]}
          intensity={point.intensity}
          color={point.color}
        />
      )}
      {directional.enabled && (
        <directionalLight
          position={[-5, 5, 5]}
          intensity={directional.intensity}
          color={directional.color}
        />
      )}
      {spot.enabled && (
        <spotLight
          position={[0, 8, 0]}
          intensity={spot.intensity}
          color={spot.color}
          angle={spot.angle}
          penumbra={0.5}
        />
      )}

      {/* Cac object de thay hieu ung cua light */}
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color="#cccccc" roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[-3, 0.5, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color="#88aacc" />
      </mesh>
      <mesh position={[3, 0.5, 0]}>
        <torusKnotGeometry args={[0.7, 0.25, 100, 16]} />
        <meshStandardMaterial color="#cc8866" metalness={0.5} />
      </mesh>

      {/* Floor de thay shadow va anh huong cua light */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </>
  );
}

export default function LightingPage() {
  return (
    <ExampleLayout title="04 - Lighting">
      <Canvas camera={{ position: [5, 5, 5] }}>
        <LightingScene />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
