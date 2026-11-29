import * as THREE from "three"

export function extrudeShape(
  shape: THREE.Shape,
  depth: number,
  bevel = 0.005,
  centerXY = false,
) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 20,
  })
  geometry.translate(0, 0, -depth / 2)
  if (centerXY) {
    geometry.computeBoundingBox()
    const box = geometry.boundingBox
    if (box) {
      geometry.translate(
        -(box.min.x + box.max.x) / 2,
        -(box.min.y + box.max.y) / 2,
        0,
      )
    }
  }
  geometry.computeVertexNormals()
  return geometry
}

export function lathe(points: Array<[number, number]>, segments = 64) {
  const geometry = new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    segments,
  )
  geometry.computeVertexNormals()
  return geometry
}

export function tryTangents(geometry: THREE.BufferGeometry) {
  if (!geometry.index) return geometry
  if (!geometry.attributes.uv || !geometry.attributes.normal) return geometry
  try {
    geometry.computeTangents()
  } catch {
    return geometry
  }
  return geometry
}
