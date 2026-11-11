import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { galeria } from "@/data/galeria"

export function Galeria() {
  return (
    <section id="galeria" className="bg-charcoal text-paper" aria-labelledby="galeria-title">
      <Shell className="pt-20 md:pt-28">
        <SectionHeading
          id="galeria-title"
          index="04"
          eyebrow="Galeria"
          title="O que a toalha cobre, a luz mostra."
          lede="Arraste para o lado. Quatro cantos da casa, sem filtro de vitrine."
          tone="dark"
        />
      </Shell>
      <div
        data-lenis-prevent
        tabIndex={0}
        aria-label="Galeria de fotos. Arraste para o lado ou use as setas do teclado."
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-20 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-gold md:px-10 md:pb-28"
      >
        {galeria.map((photo) => (
          <figure
            key={photo.src}
            className="w-[86vw] shrink-0 snap-start sm:w-[64vw] lg:w-[42vw]"
          >
            <div className="relative aspect-[4/3] bg-ink">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 86vw, 42vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-3 border border-gold/40" />
            </div>
            <figcaption className="mt-4">
              <span className="block font-serif text-2xl text-paper">{photo.caption}</span>
              <span className="mt-1 block text-[0.68rem] tracking-[0.16em] text-gold uppercase">
                {photo.detail}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
