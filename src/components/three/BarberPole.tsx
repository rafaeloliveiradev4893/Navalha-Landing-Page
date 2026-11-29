"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { lathe, tryTangents } from "@/components/three/geom"
import { createPbr } from "@/components/three/pbr"

function createCap(flip: boolean) {
  const geometry = lathe(
    [
      [0, 0],
      [0.27, 0],
      [0.3, 0.015],
      [0.26, 0.04],
      [0.24, 0.055],
      [0.32, 0.07],
      [0.33, 0.1],
      [0.22, 0.12],
      [0.16, 0.14],
      [0, 0.14],
    ],
    48,
  )
  if (flip) geometry.rotateX(Math.PI)
  return tryTangents(geometry)
}

function createFinial() {
  return tryTangents(
    lathe(
      [
        [0, 0],
        [0.1, 0],
        [0.12, 0.03],
        [0.08, 0.08],
        [0.05, 0.14],
        [0.02, 0.18],
        [0, 0.2],
      ],
      32,
    ),
  )
}

export function BarberPole() {
  const inner = useRef<THREE.Mesh>(null)
  const pbr = useMemo(() => createPbr(), [])
  const topCap = useMemo(() => createCap(false), [])
  const bottomCap = useMemo(() => createCap(true), [])
  const finial = useMemo(() => createFinial(), [])

  useFrame((_, delta) => {
    if (inner.current) inner.current.rotation.y += delta * 0.7
  })

  return (
    <group>
      <mesh ref={inner} material={pbr.helix}>
        <cylinderGeometry args={[0.182, 0.182, 1.46, 64, 1, true]} />
      </mesh>
      <mesh material={pbr.glass}>
        <cylinderGeometry args={[0.208, 0.208, 1.5, 64, 1, true]} />
      </mesh>
      <pointLight intensity={2.2} color="#ffd4b0" distance={2.4} decay={2} />
      <mesh geometry={topCap} position={[0, 0.75, 0]} material={pbr.brass} />
      <mesh geometry={finial} position={[0, 0.88, 0]} material={pbr.gold} />
      <mesh position={[0, 1.08, 0]} material={pbr.gold}>
        <sphereGeometry args={[0.07, 28, 18]} />
      </mesh>
      <mesh geometry={bottomCap} position={[0, -0.75, 0]} material={pbr.brass} />
      <mesh position={[0, -0.94, 0]} material={pbr.brass}>
        <cylinderGeometry args={[0.34, 0.36, 0.07, 40]} />
      </mesh>
      <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]} material={pbr.brass}>
        <torusGeometry args={[0.214, 0.012, 8, 40]} />
      </mesh>
      <mesh position={[0, -0.42, 0]} rotation={[Math.PI / 2, 0, 0]} material={pbr.brass}>
        <torusGeometry args={[0.214, 0.012, 8, 40]} />
      </mesh>
    </group>
  )
}
