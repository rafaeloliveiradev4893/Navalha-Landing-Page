import * as THREE from "three"

function hash(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
  return n - Math.floor(n)
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function createDataTexture(
  data: Uint8Array,
  width: number,
  height: number,
  format: THREE.PixelFormat,
  colorSpace: THREE.ColorSpace,
) {
  const texture = new THREE.DataTexture(data, width, height, format)
  texture.colorSpace = colorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.generateMipmaps = true
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

function createBrushedMaps(size = 256) {
  const roughness = new Uint8Array(size * size * 4)
  const normal = new Uint8Array(size * size * 4)
  const heightAt = (x: number, y: number) => {
    const nx = ((x % size) + size) % size
    const ny = ((y % size) + size) % size
    const grain = hash(nx, ny)
    const line = Math.sin(ny * 0.72 + hash(ny, 3) * 1.4) * 0.5 + 0.5
    const scratch = smoothstep(0.86, 1, hash(nx * 0.15, ny)) * 0.55
    return line * 0.42 + grain * 0.22 + scratch
  }

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const h = heightAt(x, y)
      const rough = Math.floor((0.16 + h * 0.5) * 255)
      const r = (y * size + x) * 4
      roughness[r] = 255
      roughness[r + 1] = rough
      roughness[r + 2] = 255
      roughness[r + 3] = 255
      const dx = heightAt(x + 1, y) - heightAt(x - 1, y)
      const dy = heightAt(x, y + 1) - heightAt(x, y - 1)
      let nx = -dx * 6
      let ny = -dy * 6
      let nz = 1
      const length = Math.hypot(nx, ny, nz) || 1
      nx /= length
      ny /= length
      nz /= length
      normal[r] = Math.floor((nx * 0.5 + 0.5) * 255)
      normal[r + 1] = Math.floor((ny * 0.5 + 0.5) * 255)
      normal[r + 2] = Math.floor((nz * 0.5 + 0.5) * 255)
      normal[r + 3] = 255
    }
  }

  return {
    roughness: createDataTexture(
      roughness,
      size,
      size,
      THREE.RGBAFormat,
      THREE.NoColorSpace,
    ),
    normal: createDataTexture(
      normal,
      size,
      size,
      THREE.RGBAFormat,
      THREE.NoColorSpace,
    ),
  }
}

function createHelixTexture(width = 512, height = 1024) {
  const data = new Uint8Array(width * height * 4)
  const red = [0.702, 0.149, 0.18]
  const cream = [0.949, 0.929, 0.894]
  const ink = [0.082, 0.075, 0.067]

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const u = x / width
      const v = y / height
      const stripe = (v * 7.2 + u * 1.9) % 1
      const band = stripe * 3
      const id = Math.floor(band)
      const f = band - id
      const a = id === 0 ? red : id === 1 ? cream : ink
      const b = id === 0 ? cream : id === 1 ? ink : red
      const mix = smoothstep(0.46, 0.54, f)
      const grain = (hash(x, y) - 0.5) * 0.04
      const ao = smoothstep(0, 0.07, v) * smoothstep(1, 0.93, v)
      const i = (y * width + x) * 4
      data[i] = Math.floor(Math.min(1, (a[0] + (b[0] - a[0]) * mix + grain) * ao) * 255)
      data[i + 1] = Math.floor(
        Math.min(1, (a[1] + (b[1] - a[1]) * mix + grain) * ao) * 255,
      )
      data[i + 2] = Math.floor(
        Math.min(1, (a[2] + (b[2] - a[2]) * mix + grain) * ao) * 255,
      )
      data[i + 3] = 255
    }
  }

  const texture = createDataTexture(
    data,
    width,
    height,
    THREE.RGBAFormat,
    THREE.SRGBColorSpace,
  )
  texture.repeat.set(1, 1)
  return texture
}

export type BarberPbr = {
  steel: THREE.MeshPhysicalMaterial
  edge: THREE.MeshPhysicalMaterial
  gold: THREE.MeshPhysicalMaterial
  brass: THREE.MeshPhysicalMaterial
  paint: THREE.MeshPhysicalMaterial
  rubber: THREE.MeshPhysicalMaterial
  glass: THREE.MeshPhysicalMaterial
  helix: THREE.MeshPhysicalMaterial
  helixMap: THREE.Texture
}

function buildPbr(): BarberPbr {
  const brush = createBrushedMaps()
  const helixMap = createHelixTexture()
  const normalScale = new THREE.Vector2(0.28, 0.28)

  const steel = new THREE.MeshPhysicalMaterial({
    color: "#e8edf2",
    metalness: 0.88,
    roughness: 0.14,
    roughnessMap: brush.roughness,
    normalMap: brush.normal,
    normalScale,
    anisotropy: 0.7,
    envMapIntensity: 1.65,
    clearcoat: 0.28,
    clearcoatRoughness: 0.22,
    specularIntensity: 1,
    specularColor: new THREE.Color("#f4f7ff"),
  })

  const edge = new THREE.MeshPhysicalMaterial({
    color: "#f4f7fb",
    metalness: 0.92,
    roughness: 0.07,
    envMapIntensity: 1.85,
    anisotropy: 0.85,
    clearcoat: 0.5,
    clearcoatRoughness: 0.1,
  })

  const gold = new THREE.MeshPhysicalMaterial({
    color: "#c6a15a",
    metalness: 1,
    roughness: 0.22,
    roughnessMap: brush.roughness,
    normalMap: brush.normal,
    normalScale: new THREE.Vector2(0.14, 0.14),
    envMapIntensity: 1.55,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    specularColor: new THREE.Color("#ffe9b8"),
  })

  const brass = new THREE.MeshPhysicalMaterial({
    color: "#b8924a",
    metalness: 1,
    roughness: 0.28,
    roughnessMap: brush.roughness,
    normalMap: brush.normal,
    normalScale: new THREE.Vector2(0.18, 0.18),
    envMapIntensity: 1.4,
    clearcoat: 0.2,
    clearcoatRoughness: 0.3,
  })

  const paint = new THREE.MeshPhysicalMaterial({
    color: "#141414",
    metalness: 0.68,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
    clearcoatNormalMap: brush.normal,
    clearcoatNormalScale: new THREE.Vector2(0.07, 0.07),
    envMapIntensity: 1.2,
    specularColor: new THREE.Color("#f0e6d2"),
  })

  const rubber = new THREE.MeshPhysicalMaterial({
    color: "#1a1a1a",
    metalness: 0.12,
    roughness: 0.72,
    envMapIntensity: 0.4,
  })

  const glass = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    metalness: 0,
    roughness: 0.028,
    transmission: 1,
    thickness: 0.2,
    ior: 1.48,
    envMapIntensity: 1.35,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    attenuationColor: new THREE.Color("#f4efe6"),
    attenuationDistance: 1.4,
  })

  const helix = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    map: helixMap,
    emissive: "#ffffff",
    emissiveMap: helixMap,
    emissiveIntensity: 0.28,
    metalness: 0.06,
    roughness: 0.42,
    envMapIntensity: 0.55,
  })

  return { steel, edge, gold, brass, paint, rubber, glass, helix, helixMap }
}

export function createPbr() {
  return buildPbr()
}
