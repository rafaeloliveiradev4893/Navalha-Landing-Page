"use client"

import { useMemo, useRef } from "react"
import { RoundedBox } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { clipperMotion } from "@/components/three/clipper-motion"
import { extrudeShape, lathe, tryTangents } from "@/components/three/geom"
import { createPbr } from "@/components/three/pbr"

function createBladeShape(width: number, teeth: number, toothDepth: number) {
  const shape = new THREE.Shape()
  const half = width / 2
  const back = 0.2
  const shoulder = width * 0.34
  shape.moveTo(-shoulder, back)
  shape.lineTo(-half + 0.04, 0.04)
  shape.lineTo(-half, 0)
  const usable = width - 0.03
  const start = -usable / 2
  const step = usable / teeth
  for (let index = 0; index < teeth; index += 1) {
    const x0 = start + index * step
    shape.lineTo(x0, 0)
    shape.lineTo(x0 + step * 0.42, -toothDepth)
    shape.lineTo(x0 + step, 0)
  }
  shape.lineTo(half, 0)
  shape.lineTo(half - 0.04, 0.04)
  shape.lineTo(shoulder, back)
  shape.quadraticCurveTo(0, back + 0.05, -shoulder, back)
  return shape
}

function createBodyGeometry() {
  const geometry = lathe(
    [
      [0, 0.84],
      [0.08, 0.84],
      [0.1, 0.8],
      [0.11, 0.72],
      [0.13, 0.6],
      [0.18, 0.46],
      [0.26, 0.28],
      [0.32, 0.1],
      [0.35, -0.08],
      [0.36, -0.22],
      [0.4, -0.32],
      [0.48, -0.42],
      [0.5, -0.5],
      [0.22, -0.5],
      [0, -0.5],
    ],
    64,
  )
  geometry.scale(1, 1, 0.58)
  geometry.computeVertexNormals()
  return tryTangents(geometry)
}

function createCapGeometry() {
  return tryTangents(
    lathe(
      [
        [0, 0],
        [0.11, 0],
        [0.13, 0.02],
        [0.1, 0.05],
        [0.07, 0.09],
        [0, 0.09],
      ],
      32,
    ),
  )
}

export function ClipperModel() {
  const group = useRef<THREE.Group>(null)
  const mover = useRef<THREE.Group>(null)
  const pbr = useMemo(() => createPbr(), [])
  const blade = useMemo(
    () => tryTangents(extrudeShape(createBladeShape(1.28, 22, 0.11), 0.045, 0.003, true)),
    [],
  )
  const movingBlade = useMemo(
    () => tryTangents(extrudeShape(createBladeShape(1.18, 22, 0.09), 0.028, 0.002, true)),
    [],
  )
  const body = useMemo(() => createBodyGeometry(), [])
  const cap = useMemo(() => createCapGeometry(), [])

  useFrame(() => {
    const rig = group.current
    if (!rig) return
    const buzz = Math.sin(clipperMotion.progress * 96)
    rig.rotation.z = buzz * 0.028
    rig.position.y = 0.2 + buzz * 0.01
    if (mover.current) {
      mover.current.position.x = buzz * 0.014
    }
  })

  return (
    <group ref={group} position={[0, 0.2, 0]} rotation={[-0.22, 0.55, 0.08]}>
      <mesh geometry={blade} position={[0, -0.72, 0.02]} rotation={[0.08, 0, 0]} material={pbr.steel} />
      <group ref={mover}>
        <mesh
          geometry={movingBlade}
          position={[0, -0.705, 0.055]}
          rotation={[0.08, 0, 0]}
          material={pbr.edge}
        />
      </group>

      <RoundedBox args={[1.02, 0.28, 0.42]} radius={0.05} smoothness={6} position={[0, -0.48, 0.02]} material={pbr.gold} />
      <RoundedBox args={[0.22, 0.06, 0.34]} radius={0.02} smoothness={4} position={[0, -0.36, 0.12]} material={pbr.brass} />

      <mesh geometry={body} material={pbr.paint} />
      <mesh geometry={cap} position={[0, 0.84, 0]} material={pbr.rubber} />
      <mesh position={[0, 0.9, 0]} material={pbr.rubber}>
        <cylinderGeometry args={[0.035, 0.05, 0.08, 16]} />
      </mesh>

      {Array.from({ length: 5 }, (_, index) => (
        <mesh
          key={index}
          position={[0, 0.28 + index * 0.055, 0]}
          scale={[1, 1, 0.58]}
          material={pbr.rubber}
        >
          <torusGeometry args={[0.255 - index * 0.012, 0.007, 8, 28]} />
        </mesh>
      ))}

      <group position={[-0.4, -0.4, 0]} rotation={[0, 0, 0.42]}>
        <mesh material={pbr.gold}>
          <capsuleGeometry args={[0.022, 0.2, 4, 12]} />
        </mesh>
        <mesh position={[0, 0.13, 0]} material={pbr.gold}>
          <sphereGeometry args={[0.036, 16, 12]} />
        </mesh>
      </group>

      <RoundedBox args={[0.14, 0.055, 0.16]} radius={0.016} smoothness={4} position={[0.02, 0.22, -0.17]} material={pbr.gold} />
      <mesh position={[0.02, 0.22, -0.2]} material={pbr.steel}>
        <boxGeometry args={[0.07, 0.028, 0.04]} />
      </mesh>

      <mesh position={[-0.28, -0.48, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={pbr.steel}>
        <cylinderGeometry args={[0.028, 0.028, 0.04, 16]} />
      </mesh>
      <mesh position={[0.28, -0.48, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={pbr.steel}>
        <cylinderGeometry args={[0.028, 0.028, 0.04, 16]} />
      </mesh>
    </group>
  )
}
