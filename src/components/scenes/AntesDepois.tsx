import Image from "next/image"
import { RazorMark } from "@/components/ui/RazorMark"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"

const frames = [
  {
    src: "/images/antes.jpg",
    alt: "Homem de cabelo crescido e barba por fazer, antes do corte.",
    label: "Antes",
  },
  {
    src: "/images/depois.jpg",
    alt: "Retrato depois do corte: cabelo curto com degradê e barba desenhada.",
    label: "Depois",
  },
]

export function AntesDepois() {
  return (
    <section id="antes-depois" className="bg-paper text-ink" aria-labelledby="antes-title">
      <Shell className="pt-20 md:pt-28">
        <SectionHeading
          id="antes-title"
          index="03"
          eyebrow="Antes e depois"
          title="A lâmina marca o meio."
          lede="Chegada de um lado, saída do outro. A divisão descansa no centro, no lugar da navalha."
          tone="light"
        />
      </Shell>
      <div className="relative mt-12 grid md:grid-cols-2">
        {frames.map((frame) => (
          <figure key={frame.label} className="relative aspect-[3/4] bg-ink md:aspect-[4/5]">
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%]"
            />
            <figcaption className="absolute top-4 left-4 bg-charcoal/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-paper uppercase">
              {frame.label}
            </figcaption>
          </figure>
        ))}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gold md:block"
          aria-hidden="true"
        />
        <RazorMark className="absolute top-1/2 left-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 md:block" />
      </div>
    </section>
  )
}
