"use client";

import { Environment } from "@react-three/drei";

import FloatingCan from "@/components/FloatingCan";
import { SodaCanProps } from "@/components/SodaCan";

// Tweak these to resize / re-space the mobile hero cluster.
const CAN_SCALE = 1.6;
const FLOAT_SPEED = 1.2;

const CANS: {
  flavor: NonNullable<SodaCanProps["flavor"]>;
  position: [number, number, number];
  rotation: [number, number, number];
}[] = [
  // Back row
  { flavor: "blackCherry", position: [0, 0.55, -0.8], rotation: [0, 0, 0.12] },
  { flavor: "lemonLime", position: [-0.95, 0.05, -0.6], rotation: [0, 0, 0.3] },
  { flavor: "watermelon", position: [0.95, 0.05, -0.6], rotation: [0, 0, -0.3] },
  // Front row
  { flavor: "grape", position: [-0.5, -0.35, 0.3], rotation: [0, 0, 0.1] },
  {
    flavor: "strawberryLemonade",
    position: [0.5, -0.35, 0.3],
    rotation: [0, 0, -0.1],
  },
];

export default function CanCluster() {
  return (
    <group>
      {CANS.map(({ flavor, position, rotation }) => (
        <group key={flavor} position={position} rotation={rotation}>
          <FloatingCan
            flavor={flavor}
            scale={CAN_SCALE}
            floatSpeed={FLOAT_SPEED}
            floatIntensity={0.4}
            rotationIntensity={0.6}
          />
        </group>
      ))}

      <Environment files="/hdr/lobby.hdr" environmentIntensity={0.9} />
      <ambientLight intensity={0.6} />
      <directionalLight intensity={5} position={[1, 2, 2]} />
    </group>
  );
}
