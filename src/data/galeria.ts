export type FotoGaleria = {
  src: string
  alt: string
  caption: string
  detail: string
}

export const galeria: FotoGaleria[] = [
  {
    src: "/images/galeria-cadeira.jpg",
    alt: "Braço de couro gasto e apoio cromado de uma cadeira de barbeiro.",
    caption: "Cadeira 02",
    detail: "Luz da tarde",
  },
  {
    src: "/images/galeria-toalha.jpg",
    alt: "Toalhas brancas dobradas, ainda quentes, sobre uma bandeja de madeira escura.",
    caption: "Toalha quente",
    detail: "Antes da barba",
  },
  {
    src: "/images/galeria-navalha.jpg",
    alt: "Navalha de cabo dourado e pente de madeira sobre linho cru.",
    caption: "A bancada",
    detail: "Navalha e pente",
  },
  {
    src: "/images/galeria-espelho.jpg",
    alt: "Espelho de moldura dourada refletindo a bancada e a cadeira do salão vazio.",
    caption: "O espelho",
    detail: "Sala principal",
  },
]
