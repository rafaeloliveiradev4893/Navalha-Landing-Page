"use client"

import { Canvas } from "@react-three/fiber"
import { ScissorsModel } from "@/components/three/Scissors"

export default function ScissorsStage({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.1, 2.55], fov: 32 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.48} />
      <directionalLight position={[2, 2.2, 3]} intensity={2.6} color="#fff1d8" />
      <directionalLight position={[-2, 0.2, 1]} intensity={1.3} color="#e4c27a" />
      <ScissorsModel />
    </Canvas>
  )
}
