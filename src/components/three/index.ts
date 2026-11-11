/** Modelos previstos para o canvas da fase 2. Ainda sem geometria. */
export const plannedModels = [
  "barber-pole",
  "scissors",
  "razor",
  "clipper",
  "comb",
] as const

export type PlannedModel = (typeof plannedModels)[number]
