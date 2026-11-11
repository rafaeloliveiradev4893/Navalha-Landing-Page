import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"

const facts = [
  { value: "4", label: "cadeiras" },
  { value: "2014", label: "na Harmonia" },
  { value: "1", label: "navalha por mão" },
]

export function Sobre() {
  return (
    <section id="casa" className="bg-paper text-ink" aria-labelledby="casa-title">
      <Shell className="grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="font-serif text-3xl leading-snug text-balance text-ink italic">
            “A navalha não apressa. Ela acerta.”
          </p>
          <p className="mt-4 text-sm text-ink-soft">Heitor Vale, fundador</p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <SectionHeading
            id="casa-title"
            index="01"
            eyebrow="A casa"
            title="Doze anos afiando o mesmo ofício."
            tone="light"
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft">
            <p>
              A Navalha & Co. abriu em 2014 numa sala estreita da Rua Harmonia,
              com duas cadeiras herdadas e um poste que ainda está na vitrine. O
              bairro encheu de fila e de neon. A régua da casa ficou onde estava:
              tesoura na mão, navalha no acabamento, máquina só onde o corte pede.
            </p>
            <p>
              O horário é seu. Sem senha de shopping, sem conversa gritada por
              cima do secador. Você senta, a toalha sobe quente e a cidade fica
              do lado de fora do vidro.
            </p>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-ink/15 pt-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-ink-soft">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-serif text-3xl text-ink md:text-4xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Shell>
    </section>
  )
}
