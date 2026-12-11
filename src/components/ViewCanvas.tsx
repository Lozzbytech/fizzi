"use client";

import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { Suspense } from "react";
import dynamic from "next/dynamic";

const Loader = dynamic(
  () => import("@react-three/drei").then((mod) => mod.Loader),
  { ssr: false },
);

type Props = object;

export default function ViewCanvas({}: Props) {
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 30,
        }}
      >
        <Canvas
          style={{ width: "100%", height: "100%", display: "block" }}
          shadows
          dpr={1}
          gl={{ antialias: true }}
          camera={{
            fov: 30,
          }}
        >
          <Suspense fallback={null}>
            <View.Port />
          </Suspense>
        </Canvas>
      </div>
      <Loader containerStyles={{ pointerEvents: "none" }} />
    </>
  );
}