"use client";

import { Canvas } from "@react-three/fiber";
import { useControls, button } from "leva";
import { OrbitControls } from "@react-three/drei";
import { Physics, RigidBody, CuboidCollider } from "@react-three/rapier";
import { useState } from "react";
import ExampleLayout from "@/components/ExampleLayout";

// Ball voi physics: roi xuong va bounce
function Ball({ position }: { position: [number, number, number] }) {
  return (
    <RigidBody
      position={position}
      colliders="ball"
      restitution={0.7} // Do nay (bounce)
    >
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#ff4466" metalness={0.3} roughness={0.4} />
      </mesh>
    </RigidBody>
  );
}

// Box voi physics
function PhysicsBox({ position }: { position: [number, number, number] }) {
  return (
    <RigidBody position={position} restitution={0.3}>
      <mesh>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="#4488ff" />
      </mesh>
    </RigidBody>
  );
}

// Floor co dinh (type="fixed" = khong bi anh huong boi gravity)
function Floor() {
  return (
    <RigidBody type="fixed">
      <CuboidCollider args={[10, 0.1, 10]} position={[0, -2, 0]} />
      <mesh position={[0, -2, 0]}>
        <boxGeometry args={[20, 0.2, 20]} />
        <meshStandardMaterial color="#333" />
      </mesh>
    </RigidBody>
  );
}

function PhysicsScene() {
  const [objects, setObjects] = useState<
    { type: "ball" | "box"; position: [number, number, number]; id: number }[]
  >([
    { type: "ball", id: 0, position: [0, 5, 0] },
    { type: "ball", id: 1, position: [1, 7, 0.5] },
    { type: "box", id: 2, position: [-1, 6, -0.5] },
  ]);

  const { gravity } = useControls({
    gravity: { value: -9.81, min: -20, max: 0, step: 0.1 },
    "Add Ball": button(() => {
      const x = (Math.random() - 0.5) * 4;
      const z = (Math.random() - 0.5) * 4;
      setObjects((prev) => [
        ...prev,
        { type: "ball", id: Date.now(), position: [x, 8, z] },
      ]);
    }),
    "Add Box": button(() => {
      const x = (Math.random() - 0.5) * 4;
      const z = (Math.random() - 0.5) * 4;
      setObjects((prev) => [
        ...prev,
        { type: "box", id: Date.now(), position: [x, 8, z] },
      ]);
    }),
    Reset: button(() => {
      setObjects([
        { type: "ball", id: Date.now(), position: [0, 5, 0] },
        { type: "ball", id: Date.now() + 1, position: [1, 7, 0.5] },
        { type: "box", id: Date.now() + 2, position: [-1, 6, -0.5] },
      ]);
    }),
  });

  return (
    // Physics wrapper: gravity control bang Leva
    <Physics gravity={[0, gravity, 0]}>
      <Floor />
      {objects.map((obj) =>
        obj.type === "ball" ? (
          <Ball key={obj.id} position={obj.position} />
        ) : (
          <PhysicsBox key={obj.id} position={obj.position} />
        )
      )}
    </Physics>
  );
}

export default function PhysicsPage() {
  return (
    <ExampleLayout title="10 - Physics">
      <Canvas camera={{ position: [8, 6, 8] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={1} />
        <PhysicsScene />
        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
