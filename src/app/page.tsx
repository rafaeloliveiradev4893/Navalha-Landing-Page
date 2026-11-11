import { Agendamento } from "@/components/scenes/Agendamento"
import { AntesDepois } from "@/components/scenes/AntesDepois"
import { Depoimentos } from "@/components/scenes/Depoimentos"
import { Equipe } from "@/components/scenes/Equipe"
import { Footer } from "@/components/scenes/Footer"
import { Galeria } from "@/components/scenes/Galeria"
import { Hero } from "@/components/scenes/Hero"
import { Servicos } from "@/components/scenes/Servicos"
import { Sobre } from "@/components/scenes/Sobre"
import { Transicao } from "@/components/scenes/Transicao"

export default function HomePage() {
  return (
    <>
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Transicao />
        <Sobre />
        <Servicos />
        <AntesDepois />
        <Galeria />
        <Equipe />
        <Depoimentos />
        <Agendamento />
      </main>
      <Footer />
    </>
  )
}
