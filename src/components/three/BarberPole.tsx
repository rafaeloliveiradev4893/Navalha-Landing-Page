"use client"

import { useLayoutEffect, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

function createStripeTexture() {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 512
  const context = canvas.getContext("2d")
  if (!context) {
    const fallback = new THREE.CanvasTexture(canvas)
    return fallback
  }

  context.fillStyle = "#141414"
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.save()
  context.translate(canvas.width / 2, canvas.height / 2)
  context.rotate(-0.55)
  const colors = ["#B3262E", "#F2EDE4", "#1A1814"]
  for (let index = -16; index < 24; index += 1) {
    context.fillStyle = colors[((index % 3) + 3) % 3] ?? "#B3262E"
    context.fillRect(-400, index * 34, 800, 34)
  }
  context.restore()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 2)
  texture.anisotropy = 8
  return texture
}

const brass = new THREE.MeshStandardMaterial({
  color: "#C6A15A",
  metalness: 0.92,
  roughness: 0.28,
})

export function BarberPole() {
  const group = useRef<THREE.Group>(null)
  const stripes = useRef<THREE.MeshStandardMaterial>(null)

  useLayoutEffect(() => {
    const texture = createStripeTexture()
    const material = stripes.current
    if (material) {
      material.map = texture
      material.needsUpdate = true
    }
    return () => {
      texture.dispose()
    }
  }, [])

  useFrame((_, delta) => {
    const map = stripes.current?.map
    const pole = group.current
    if (!map || !pole) return
    // Textura e rotação do Three.js são mutáveis de propósito, a cada frame.
    // eslint-disable-next-line react-hooks/immutability
    map.offset.y = (map.offset.y + delta * 0.22) % 1
    pole.rotation.y += delta * 0.45
  })

  return (
    <group ref={group}>
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 1.48, 40]} />
        <meshStandardMaterial ref={stripes} metalness={0.12} roughness={0.42} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.255, 0.255, 1.52, 40]} />
        <meshStandardMaterial
          color="#f4efe6"
          transparent
          opacity={0.16}
          metalness={0.2}
          roughness={0.08}
        />
      </mesh>
      <mesh position={[0, 0.82, 0]} material={brass}>
        <cylinderGeometry args={[0.28, 0.3, 0.12, 32]} />
      </mesh>
      <mesh position={[0, 0.9, 0]} material={brass}>
        <sphereGeometry args={[0.12, 24, 16]} />
      </mesh>
      <mesh position={[0, -0.82, 0]} material={brass}>
        <cylinderGeometry args={[0.3, 0.28, 0.12, 32]} />
      </mesh>
      <mesh position={[0, -0.96, 0]} material={brass}>
        <cylinderGeometry args={[0.36, 0.36, 0.08, 32]} />
      </mesh>
    </group>
  )
}
