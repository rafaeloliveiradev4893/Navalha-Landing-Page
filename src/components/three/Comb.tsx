"use client"

import { useMemo } from "react"
import { lathe, tryTangents } from "@/components/three/geom"
import { createPbr } from "@/components/three/pbr"

const wide = Array.from({ length: 11 }, (_, index) => index)
const fine = Array.from({ length: 18 }, (_, index) => index)

function createSpine() {
  const geometry = lathe(
    [
      [0, -0.58],
      [0.028, -0.58],
      [0.038, -0.55],
      [0.04, -0.2],
      [0.04, 0.42],
      [0.036, 0.54],
      [0.018, 0.57],
      [0, 0.57],
    ],
    28,
  )
  geometry.rotateZ(Math.PI / 2)
  geometry.scale(1, 1, 0.42)
  geometry.computeVertexNormals()
  return tryTangents(geometry)
}

export function Comb() {
  const pbr = useMemo(() => createPbr(), [])
  const spine = useMemo(() => createSpine(), [])

  return (
    <group rotation={[0.25, 0.4, -0.55]}>
      <mesh geometry={spine} material={pbr.steel} />
      <mesh position={[-0.5, 0.0, 0]} rotation={[Math.PI / 2, 0, 0]} material={pbr.steel}>
        <torusGeometry args={[0.028, 0.008, 10, 20]} />
      </mesh>
      {wide.map((tooth) => {
        const t = tooth / (wide.length - 1)
        const arch = Math.sin(t * Math.PI) * 0.012
        return (
          <mesh
            key={`w-${tooth}`}
            position={[-0.32 + tooth * 0.042, -0.12 + arch, 0]}
            material={pbr.steel}
          >
            <cylinderGeometry args={[0.0032, 0.009, 0.26, 6]} />
          </mesh>
        )
      })}
      {fine.map((tooth) => {
        const t = tooth / (fine.length - 1)
        const arch = Math.sin(t * Math.PI) * 0.01
        return (
          <mesh
            key={`f-${tooth}`}
            position={[0.16 + tooth * 0.02, -0.1 + arch, 0]}
            material={pbr.edge}
          >
            <cylinderGeometry args={[0.0022, 0.006, 0.22, 6]} />
          </mesh>
        )
      })}
    </group>
  )
}
