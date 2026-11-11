import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { depoimentos, numeros } from "@/data/depoimentos"
import { cn } from "cn"

export function Depoimentos() {
  return (
    <section
      id="depoimentos"
      className="bg-charcoal text-paper"
      aria-labelledby="depoimentos-title"
    >
      <Shell className="py-20 md:py-28">
        <SectionHeading
          id="depoimentos-title"
          index="06"
          eyebrow="A casa em números"
          title="Quem senta, volta."
          lede="Doze anos de casa, dezoito mil cadeiras e uma nota que a gente não arredonda para cima."
          tone="dark"
        />
        <dl className="mt-12 grid gap-8 border-y border-gold/25 py-8 sm:grid-cols-3">
          {numeros.map((item) => (
            <div key={item.id}>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                {item.label}
              </dt>
              <dd className="mt-3 font-serif text-5xl tracking-tight text-paper md:text-6xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {depoimentos.map((item) => (
            <Card
              key={item.id}
              className={cn(
                "rounded-none border-l-2 border-l-gold bg-transparent text-paper shadow-none ring-gold/25",
                item.featured && "lg:col-span-1",
              )}
            >
              <CardContent className="pt-2">
                <figure>
                  <blockquote>
                    <p
                      className={cn(
                        "font-serif leading-snug text-balance",
                        item.featured ? "text-3xl" : "text-2xl",
                      )}
                    >
                      “{item.quote}”
                    </p>
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-paper/70">
                    <cite className="font-medium text-paper not-italic">{item.name}</cite>
                    <span className="mt-1 block text-[0.68rem] tracking-[0.16em] text-gold uppercase">
                      {item.role}
                    </span>
                  </figcaption>
                </figure>
              </CardContent>
            </Card>
          ))}
        </div>
      </Shell>
    </section>
  )
}
