"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { scissorsMotion } from "@/components/three/scissors-motion"

const steel = new THREE.MeshStandardMaterial({
  color: "#e7ebef",
  metalness: 0.94,
  roughness: 0.18,
})

const gold = new THREE.MeshStandardMaterial({
  color: "#c6a15a",
  metalness: 0.9,
  roughness: 0.28,
})

function Blade({ side }: { side: 1 | -1 }) {
  const group = useRef<THREE.Group>(null)

  useFrame(() => {
    const rig = group.current
    if (!rig) return
    rig.rotation.z = side * scissorsMotion.open
  })

  return (
    <group ref={group}>
      <mesh position={[side * 0.015, 0.62, 0]} rotation={[0, 0, side * -0.05]} material={steel}>
        <boxGeometry args={[0.045, 1.22, 0.018]} />
      </mesh>
      <mesh position={[side * 0.05, 0.08, 0]} material={gold}>
        <boxGeometry args={[0.12, 0.16, 0.04]} />
      </mesh>
      <mesh position={[side * 0.2, -0.38, 0]} rotation={[Math.PI / 2, 0, 0]} material={gold}>
        <torusGeometry args={[0.2, 0.04, 10, 28]} />
      </mesh>
    </group>
  )
}

export function ScissorsModel() {
  return (
    <group rotation={[0.35, 0.4, 0]} position={[0, 0.05, 0]}>
      <Blade side={1} />
      <Blade side={-1} />
      <mesh material={gold}>
        <cylinderGeometry args={[0.06, 0.06, 0.08, 20]} />
      </mesh>
    </group>
  )
}
