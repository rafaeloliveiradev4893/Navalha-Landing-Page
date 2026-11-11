export const site = {
  name: "Navalha & Co.",
  tagline: "Corte clássico. Atitude moderna.",
  description:
    "Barbearia em Vila Madalena. Corte clássico, barba na navalha e sobrancelha, com hora marcada e toalha quente. Desde 2014.",
  phoneDisplay: "(11) 90000-0000",
  phoneE164: "+5511900000000",
  whatsapp: "5511900000000",
  email: "ola@navalhaeco.com.br",
  instagram: "https://instagram.com/navalhaeco",
  instagramHandle: "@navalhaeco",
  address: {
    street: "Rua Harmonia, 218",
    neighborhood: "Vila Madalena",
    city: "São Paulo",
    region: "SP",
    postalCode: "05435-000",
    country: "BR",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Rua+Harmonia+218+Vila+Madalena+Sao+Paulo",
  hours: [
    { days: "Terça a sexta", hours: "10h – 20h" },
    { days: "Sábado", hours: "9h – 18h" },
    { days: "Domingo e segunda", hours: "Fechado" },
  ],
  founded: 2014,
} as const

export const nav = [
  { href: "#casa", label: "A casa" },
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Galeria" },
  { href: "#equipe", label: "Equipe" },
  { href: "#agenda", label: "Agenda" },
] as const
