"use client"

import { Canvas } from "@react-three/fiber"
import { ClipperModel } from "@/components/three/Clipper"

export default function ClipperStage({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0.15, -0.05, 3.15], fov: 32 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[2.2, 2.4, 3.2]} intensity={2.8} color="#fff3df" />
      <directionalLight position={[-2.2, 0.4, 1.2]} intensity={1.5} color="#e7c98a" />
      <ClipperModel />
    </Canvas>
  )
}
