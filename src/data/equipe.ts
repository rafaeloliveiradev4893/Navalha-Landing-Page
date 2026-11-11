export type Barbeiro = {
  id: string
  name: string
  role: string
  bio: string
  image?: string
  alt?: string
  monogram?: string
}

export const equipe: Barbeiro[] = [
  {
    id: "heitor",
    name: "Heitor Vale",
    role: "Fundador",
    bio: "Dezoito anos de cadeira. O clássico com risco é dele, e a casa também.",
    image: "/images/equipe-heitor.jpg",
    alt: "Retrato de Heitor Vale, homem de cabelo curto grisalho e barba aparada, de camisa preta no salão.",
  },
  {
    id: "caio",
    name: "Caio Nogueira",
    role: "Fade e textura",
    bio: "Veio do Rio para um mês. Ficou pelo café da esquina e pela cadeira da janela.",
    image: "/images/equipe-caio.jpg",
    alt: "Retrato de Caio Nogueira, homem de cabelo cacheado e bigode, de camiseta branca e avental escuro.",
  },
  {
    id: "marina",
    name: "Marina Costa",
    role: "Barba e sobrancelha",
    bio: "A mão mais quieta da casa. Enxerga o contorno antes de encostar a lâmina.",
    image: "/images/equipe-marina.jpg",
    alt: "Retrato de Marina Costa, mulher de cabelo preso e brinco dourado, de camisa preta.",
  },
  {
    id: "davi",
    name: "Davi Lemos",
    role: "Aprendiz",
    bio: "Cortes sociais e o primeiro bigode. Ainda pergunta antes de pegar a navalha.",
    monogram: "D",
  },
]
