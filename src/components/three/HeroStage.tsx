"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { ContactShadows, Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"
import { BarberPole } from "@/components/three/BarberPole"
import { Comb } from "@/components/three/Comb"
import { heroMotion } from "@/components/three/hero-motion"

function Rig() {
  const pole = useRef<THREE.Group>(null)
  const comb = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const scroll = heroMotion.scroll
    const px = heroMotion.pointer.x
    const py = heroMotion.pointer.y

    if (pole.current) {
      pole.current.position.x = THREE.MathUtils.damp(
        pole.current.position.x,
        -0.35 + px * 0.12,
        3,
        delta,
      )
      pole.current.position.y = THREE.MathUtils.damp(
        pole.current.position.y,
        -scroll * 0.55 + py * 0.08,
        3,
        delta,
      )
      pole.current.rotation.z = THREE.MathUtils.damp(
        pole.current.rotation.z,
        px * -0.12,
        3,
        delta,
      )
      pole.current.rotation.x = scroll * 0.35
    }

    if (comb.current) {
      const time = performance.now() / 1000
      comb.current.position.x = THREE.MathUtils.damp(
        comb.current.position.x,
        0.48 + px * 0.22,
        4,
        delta,
      )
      comb.current.position.y = THREE.MathUtils.damp(
        comb.current.position.y,
        0.35 + py * 0.35 + Math.sin(time * 1.2) * 0.05 - scroll * 0.3,
        4,
        delta,
      )
      comb.current.rotation.y = THREE.MathUtils.damp(
        comb.current.rotation.y,
        px * 0.6,
        4,
        delta,
      )
      comb.current.rotation.z = THREE.MathUtils.damp(
        comb.current.rotation.z,
        -0.15 + py * 0.25,
        4,
        delta,
      )
    }
  })

  return (
    <>
      <group ref={pole} position={[-0.35, 0, 0]}>
        <BarberPole />
      </group>
      <group ref={comb} position={[0.48, 0.42, 0.15]} scale={0.82}>
        <Comb />
      </group>
    </>
  )
}

export default function HeroStage({ active }: { active: boolean }) {
  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 2]}
      frameloop={active ? "always" : "demand"}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0.1, 0.05, 3.55], fov: 34 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
    >
      <ambientLight intensity={0.28} />
      <directionalLight position={[2.4, 3.2, 2.2]} intensity={2.4} color="#ffe4bf" />
      <directionalLight position={[-2.6, 0.6, -1.4]} intensity={1.6} color="#B8914A" />
      <spotLight
        position={[0.4, 2.4, 3]}
        intensity={10}
        angle={0.45}
        penumbra={0.85}
        color="#fff6e8"
      />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffe1b0"
          position={[2, 2, 2]}
          scale={[4, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#B8914A"
          position={[-3, 0.5, -2]}
          scale={[3, 2, 1]}
        />
      </Environment>
      <Rig />
      <ContactShadows
        position={[0, -1.15, 0]}
        opacity={0.38}
        scale={5}
        blur={2.4}
        far={2.2}
        color="#000000"
      />
    </Canvas>
  )
}
