/** Modelos 3D da casa: poste, máquina e pente. */
export const plannedModels = [
  "barber-pole",
  "razor",
  "clipper",
  "comb",
] as const

export type PlannedModel = (typeof plannedModels)[number]
