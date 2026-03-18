"use client";

import { Canvas } from "@react-three/fiber";
import { useControls } from "leva";
import { OrbitControls, Text } from "@react-three/drei";
import ExampleLayout from "@/components/ExampleLayout";

// Component hien thi 1 sphere voi material cu the
function MaterialSphere({
  position,
  label,
  children,
}: {
  position: [number, number, number];
  label: string;
  children: React.ReactNode;
}) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        {children}
      </mesh>
      {/* Label hien thi ten material ben duoi sphere */}
      <Text position={[0, -1.5, 0]} fontSize={0.3} color="white">
        {label}
      </Text>
    </group>
  );
}

export default function MaterialsPage() {
  // Control chung cho cac material co roughness/metalness
  const { color, roughness, metalness } = useControls({
    color: "#ff6644",
    roughness: { value: 0.5, min: 0, max: 1, step: 0.01 },
    metalness: { value: 0.5, min: 0, max: 1, step: 0.01 },
  });

  return (
    <ExampleLayout title="03 - Materials">
      <Canvas camera={{ position: [0, 2, 10] }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, 3, -5]} intensity={0.5} color="#88aaff" />

        {/* MeshBasicMaterial: khong bi anh huong boi anh sang */}
        <MaterialSphere position={[-4.5, 0, 0]} label="Basic">
          <meshBasicMaterial color={color} />
        </MaterialSphere>

        {/* MeshLambertMaterial: diffuse shading don gian */}
        <MaterialSphere position={[-1.5, 0, 0]} label="Lambert">
          <meshLambertMaterial color={color} />
        </MaterialSphere>

        {/* MeshPhongMaterial: co specular highlight */}
        <MaterialSphere position={[1.5, 0, 0]} label="Phong">
          <meshPhongMaterial color={color} shininess={100} />
        </MaterialSphere>

        {/* MeshStandardMaterial: PBR, ho tro roughness va metalness */}
        <MaterialSphere position={[4.5, 0, 0]} label="Standard">
          <meshStandardMaterial
            color={color}
            roughness={roughness}
            metalness={metalness}
          />
        </MaterialSphere>

        <OrbitControls />
      </Canvas>
    </ExampleLayout>
  );
}
