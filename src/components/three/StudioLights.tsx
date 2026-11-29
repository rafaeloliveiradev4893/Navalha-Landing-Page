"use client"

import { Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"
import type { RootState } from "@react-three/fiber"

export function setupBarberGl({ gl }: Pick<RootState, "gl">) {
  gl.setClearColor(0x000000, 0)
  gl.toneMapping = THREE.ACESFilmicToneMapping
  gl.toneMappingExposure = 1.08
  gl.outputColorSpace = THREE.SRGBColorSpace
}

export function StudioLights({
  resolution = 256,
}: {
  resolution?: number
}) {
  return (
    <>
      <hemisphereLight args={["#fff6ea", "#2a241c", 0.42]} />
      <spotLight
        position={[2.1, 3.4, 2.6]}
        intensity={8.2}
        angle={0.42}
        penumbra={0.9}
        color="#fff4e6"
      />
      <spotLight
        position={[-2.6, 1.4, 1.8]}
        intensity={3.1}
        angle={0.55}
        penumbra={0.85}
        color="#d4bc86"
      />
      <directionalLight position={[0.2, 1.4, 4.2]} intensity={2.4} color="#fff8f0" />
      <directionalLight position={[-1.6, 0.2, -2.4]} intensity={1.15} color="#9eb6d4" />
      <Environment frames={1} resolution={resolution} environmentIntensity={1.2}>
        <Lightformer
          form="rect"
          intensity={5.4}
          color="#fff7ee"
          position={[0, 4.6, 1.4]}
          rotation={[-Math.PI / 2.15, 0, 0]}
          scale={[8, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#ffffff"
          position={[0.15, 0.6, 4.4]}
          scale={[3.2, 2.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#ffffff"
          position={[4.2, 2.2, 2.6]}
          scale={[2.4, 5.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#c6a15a"
          position={[-4.2, 0.6, -1.8]}
          scale={[4, 3.2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.7}
          color="#ffe6c4"
          position={[0, 0.4, -4]}
          scale={5.2}
        />
      </Environment>
    </>
  )
}
