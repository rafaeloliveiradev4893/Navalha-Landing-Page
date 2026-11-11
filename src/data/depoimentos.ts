export const numeros = [
  { id: "clientes", value: "18 mil", label: "clientes atendidos" },
  { id: "anos", value: "12", label: "anos de casa" },
  { id: "nota", value: "4,9", label: "avaliação média" },
] as const

export type Depoimento = {
  id: string
  quote: string
  name: string
  role: string
  featured?: boolean
}

export const depoimentos: Depoimento[] = [
  {
    id: "lucas",
    quote: "Saio de lá parecendo que dormi melhor, não que paguei um corte.",
    name: "Lucas Pires",
    role: "Arquiteto",
    featured: true,
  },
  {
    id: "bruno",
    quote: "Marquei por indicação e agora é a única agenda que eu não furo.",
    name: "Bruno Azevedo",
    role: "Designer",
  },
  {
    id: "theo",
    quote: "A Marina acerta a sobrancelha sem me deixar com cara de surpresa.",
    name: "Theo Martins",
    role: "Músico",
  },
]
