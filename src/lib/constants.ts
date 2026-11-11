/**
 * Valores de movimento da fase 1.
 * O lerp do Lenis já vale. Os scrub ficam reservados para as cenas seguintes
 * e ainda não dirigem nenhuma animação.
 */
export const motion = {
  lenis: {
    lerp: 0.085,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.05,
    anchorOffset: -88,
  },
  scrub: {
    clipper: 1,
    scissors: 0.8,
    razor: 1,
    gallery: 1,
    counters: 0.4,
  },
} as const
