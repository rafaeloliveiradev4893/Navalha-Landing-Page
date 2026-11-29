"use client"

import { Canvas } from "@react-three/fiber"
import { ClipperModel } from "@/components/three/Clipper"
import { StudioLights, setupBarberGl } from "@/components/three/StudioLights"

export default function ClipperStage({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0.15, -0.05, 3.15], fov: 32 }}
      onCreated={setupBarberGl}
      className="h-full w-full"
    >
      <StudioLights resolution={192} />
      <ClipperModel />
    </Canvas>
  )
}
