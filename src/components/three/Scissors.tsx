"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { scissorsMotion } from "@/components/three/scissors-motion"

const steel = new THREE.MeshStandardMaterial({
  color: "#eceff3",
  metalness: 0.92,
  roughness: 0.16,
})

const gold = new THREE.MeshStandardMaterial({
  color: "#c6a15a",
  metalness: 0.88,
  roughness: 0.3,
})

function Half({ side }: { side: 1 | -1 }) {
  const arm = useRef<THREE.Group>(null)

  useFrame(() => {
    const rig = arm.current
    if (!rig) return
    rig.rotation.z = side * scissorsMotion.open
  })

  return (
    <group ref={arm}>
      <mesh position={[0, 0.72, side * 0.012]} material={steel}>
        <boxGeometry args={[0.085, 1.28, 0.02]} />
      </mesh>
      <mesh position={[side * 0.02, 0.16, side * 0.012]} material={steel}>
        <boxGeometry args={[0.12, 0.22, 0.028]} />
      </mesh>
      <mesh position={[0, -0.22, 0]} material={gold}>
        <boxGeometry args={[0.07, 0.42, 0.03]} />
      </mesh>
      <mesh position={[side * 0.02, -0.62, 0]} material={gold}>
        <torusGeometry args={[0.2, 0.042, 14, 32]} />
      </mesh>
    </group>
  )
}

export function ScissorsModel() {
  return (
    <group rotation={[0.18, 0.28, 0]}>
      <Half side={1} />
      <Half side={-1} />
      <mesh rotation={[Math.PI / 2, 0, 0]} material={gold}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 24]} />
      </mesh>
    </group>
  )
}
