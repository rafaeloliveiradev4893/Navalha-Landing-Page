import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { servicos } from "@/data/servicos"
import { formatPrice } from "@/lib/format"
import { cn } from "cn"

export function Servicos() {
  return (
    <section
      id="servicos"
      className="bg-charcoal text-paper"
      aria-labelledby="servicos-title"
    >
      <Shell className="py-20 md:py-28">
        <SectionHeading
          id="servicos-title"
          index="02"
          eyebrow="Serviços"
          title="O cardápio da cadeira."
          lede="Quatro serviços. Preço fechado, tempo combinado, sem surpresa na hora de levantar."
          tone="dark"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {servicos.map((service) => (
            <Card
              key={service.id}
              className={cn(
                "rounded-none bg-charcoal text-paper ring-gold/35",
                service.id === "combo" && "md:col-span-2",
              )}
            >
              <CardHeader>
                <p className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                  {service.index}
                </p>
                <CardTitle className="font-serif text-4xl text-paper">
                  {service.name}
                </CardTitle>
                <CardDescription className="text-base text-paper/70">
                  {service.summary}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="max-w-2xl leading-relaxed text-paper/75">
                  {service.description}
                </p>
              </CardContent>
              <CardFooter className="justify-between border-gold/25 bg-transparent text-paper">
                <span className="text-sm tracking-[0.08em] uppercase">
                  {service.duration}
                </span>
                <span className="font-serif text-2xl text-gold tabular-nums">
                  {formatPrice(service.price)}
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Shell>
    </section>
  )
}
