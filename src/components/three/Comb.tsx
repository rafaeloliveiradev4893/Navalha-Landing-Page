"use client"

import { useMemo } from "react"
import * as THREE from "three"

const teeth = Array.from({ length: 15 }, (_, index) => index)

export function Comb() {
  const metal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d4bc86",
        metalness: 0.86,
        roughness: 0.26,
      }),
    [],
  )

  return (
    <group rotation={[0.25, 0.4, -0.55]}>
      <mesh position={[0, 0.08, 0]} material={metal}>
        <boxGeometry args={[0.92, 0.07, 0.045]} />
      </mesh>
      {teeth.map((tooth) => (
        <mesh
          key={tooth}
          position={[-0.39 + tooth * 0.056, -0.08, 0]}
          material={metal}
        >
          <boxGeometry args={[0.018, 0.22, 0.03]} />
        </mesh>
      ))}
    </group>
  )
}
