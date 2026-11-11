export type Servico = {
  id: string
  index: string
  name: string
  summary: string
  description: string
  duration: string
  minutes: number
  price: number
}

export const servicos: Servico[] = [
  {
    id: "corte",
    index: "01",
    name: "Corte",
    summary: "Tesoura, máquina e acabamento na navalha.",
    description:
      "Consulta de formato, corte no seu tempo e finalização com o óleo ou a pomada da casa. Sem encaixe corrido.",
    duration: "45 min",
    minutes: 45,
    price: 90,
  },
  {
    id: "barba",
    index: "02",
    name: "Barba",
    summary: "Toalha quente, óleo e navalha aberta.",
    description:
      "Contorno preciso e pele calma. A toalha sobe quente, a lâmina desce devagar, o resto espera.",
    duration: "30 min",
    minutes: 30,
    price: 70,
  },
  {
    id: "combo",
    index: "03",
    name: "Combo",
    summary: "Corte e barba na mesma cadeira.",
    description:
      "O ritual completo. Uma hora e quinze de silêncio, espuma e conversa baixa, sem trocar de lugar.",
    duration: "75 min",
    minutes: 75,
    price: 140,
  },
  {
    id: "sobrancelha",
    index: "04",
    name: "Sobrancelha",
    summary: "Limpeza com pinça e navalha, sem desenho marcado.",
    description:
      "Abre o olhar e para por aí. Nada de arco desenhado, nada de cara de surpresa no espelho.",
    duration: "15 min",
    minutes: 15,
    price: 40,
  },
]
