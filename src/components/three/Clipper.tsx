"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { clipperMotion } from "@/components/three/clipper-motion"

const steel = new THREE.MeshStandardMaterial({
  color: "#e4e7eb",
  metalness: 0.94,
  roughness: 0.2,
})

const gold = new THREE.MeshStandardMaterial({
  color: "#c6a15a",
  metalness: 0.9,
  roughness: 0.28,
})

const body = new THREE.MeshStandardMaterial({
  color: "#1c1c1c",
  metalness: 0.78,
  roughness: 0.34,
})

const teeth = Array.from({ length: 11 }, (_, index) => index)

export function ClipperModel() {
  const group = useRef<THREE.Group>(null)

  useFrame(() => {
    const rig = group.current
    if (!rig) return
    const buzz = Math.sin(clipperMotion.progress * 96)
    rig.rotation.z = buzz * 0.04
    rig.position.y = 0.2 + buzz * 0.012
  })

  return (
    <group ref={group} position={[0, 0.2, 0]} rotation={[-0.18, 0.25, 0]}>
      <mesh position={[0, -0.78, 0.08]} material={steel}>
        <boxGeometry args={[1.35, 0.06, 0.16]} />
      </mesh>
      {teeth.map((tooth) => (
        <mesh key={tooth} position={[-0.5 + tooth * 0.1, -0.84, 0.14]} material={steel}>
          <boxGeometry args={[0.04, 0.07, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, -0.52, 0]} material={gold}>
        <boxGeometry args={[1.12, 0.34, 0.4]} />
      </mesh>
      <mesh position={[0, 0.02, 0]} material={body}>
        <boxGeometry args={[0.74, 0.78, 0.36]} />
      </mesh>
      <mesh position={[0, 0.58, 0]} material={body}>
        <cylinderGeometry args={[0.2, 0.34, 0.46, 28]} />
      </mesh>
      <mesh position={[0.42, 0.02, 0]} rotation={[0, 0, Math.PI / 2]} material={gold}>
        <cylinderGeometry args={[0.055, 0.055, 0.18, 14]} />
      </mesh>
    </group>
  )
}
