import Image from "next/image"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { equipe } from "@/data/equipe"

export function Equipe() {
  return (
    <section id="equipe" className="bg-paper text-ink" aria-labelledby="equipe-title">
      <Shell className="py-20 md:py-28">
        <SectionHeading
          id="equipe-title"
          index="05"
          eyebrow="Equipe"
          title="Quatro mãos, uma régua."
          lede="Cada cadeira tem dono. Você pode pedir alguém, ou deixar a casa escolher pelo corte."
          tone="light"
        />
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((person) => (
            <li key={person.id}>
              <Card className="h-full rounded-none bg-transparent text-ink shadow-none ring-0">
                {person.image ? (
                  <div className="relative aspect-[3/4] bg-ink">
                    <Image
                      src={person.image}
                      alt={person.alt ?? ""}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover object-[center_20%]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[3/4] items-end border border-gold/60 bg-charcoal p-5">
                    <span className="font-serif text-7xl text-gold">{person.monogram}</span>
                  </div>
                )}
                <CardHeader className="px-0 pt-4">
                  <CardTitle className="font-serif text-2xl text-ink">
                    {person.name}
                  </CardTitle>
                  <CardDescription className="text-[0.68rem] tracking-[0.16em] text-barber uppercase">
                    {person.role}
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0">
                  <p className="text-sm leading-relaxed text-ink-soft">{person.bio}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </Shell>
    </section>
  )
}
