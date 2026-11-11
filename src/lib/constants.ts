/**
 * Movimento já ligado na página.
 * scrub.clipper, scissors e razor já estão ligados. Galeria e contadores seguem reservados.
 */
export const motion = {
  lenis: {
    lerp: 0.085,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.05,
    anchorOffset: -88,
  },
  hero: {
    scrub: 0.65,
    revealDuration: 1.05,
    revealEase: "power3.inOut",
    lineDuration: 0.95,
    lineStagger: 0.12,
    lineEase: "power3.out",
    magneticRadius: 120,
    magneticStrength: 0.38,
    loaderCapMs: 1700,
  },
  scrub: {
    clipper: 1,
    scissors: 0.8,
    razor: 1,
    gallery: 1,
    counters: 0.4,
  },
} as const
