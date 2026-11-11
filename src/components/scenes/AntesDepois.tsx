"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { motion } from "@/lib/constants"

const frames = {
  before: {
    src: "/images/antes.jpg",
    alt: "Homem de cabelo crescido e barba por fazer, antes do corte.",
  },
  after: {
    src: "/images/depois.jpg",
    alt: "Retrato depois do corte: cabelo curto com degradê e barba desenhada.",
  },
}

function RazorBlade() {
  return (
    <svg viewBox="0 0 72 320" className="h-full w-full" aria-hidden="true">
      <path d="M36 4 v210" stroke="#f7f4ee" strokeWidth="2.5" />
      <path d="M26 200 h20 l7 28 H19 z" fill="#c6a15a" />
      <rect x="22" y="226" width="28" height="72" rx="3" fill="#b8914a" />
      <circle cx="36" cy="278" r="4.5" fill="#b3262e" />
    </svg>
  )
}

export function AntesDepois() {
  const zoneRef = useRef<HTMLDivElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const bladeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const zone = zoneRef.current
    const curtain = curtainRef.current
    const blade = bladeRef.current
    if (!zone || !curtain || !blade) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    registerGsap()

    const apply = (progress: number) => {
      const position = 0.1 + progress * 0.78
      curtain.style.clipPath = `inset(0 ${100 - position * 100}% 0 0)`
      blade.style.left = `${position * 100}%`
    }

    apply(0)
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: zone,
        start: "top top",
        end: "bottom bottom",
        scrub: motion.scrub.razor,
        onUpdate: (self) => apply(self.progress),
      })
    }, zone)

    return () => context.revert()
  }, [])

  return (
    <section id="antes-depois" className="bg-paper text-ink">
      <div className="compare-static">
        <Shell className="pt-20 md:pt-28">
          <SectionHeading
            id="antes-title"
            index="03"
            eyebrow="Antes e depois"
            title="A lâmina marca o meio."
            lede="Chegada de um lado, saída do outro."
            tone="light"
          />
        </Shell>
        <div className="relative mt-12 grid md:grid-cols-2">
          <figure className="relative aspect-[3/4] bg-ink md:aspect-[4/5]">
            <Image
              src={frames.before.src}
              alt={frames.before.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%]"
            />
            <figcaption className="absolute top-4 left-4 bg-charcoal/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-paper uppercase">
              Antes
            </figcaption>
          </figure>
          <figure className="relative aspect-[3/4] bg-ink md:aspect-[4/5]">
            <Image
              src={frames.after.src}
              alt={frames.after.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_20%]"
            />
            <figcaption className="absolute top-4 left-4 bg-charcoal/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-paper uppercase">
              Depois
            </figcaption>
          </figure>
        </div>
      </div>

      <div ref={zoneRef} className="compare-zone relative h-[150vh] md:h-[175vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center py-20">
          <Shell>
            <p className="text-[0.68rem] font-medium tracking-[0.22em] text-barber uppercase">
              03 — Antes e depois
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-4xl leading-[0.95] text-ink md:text-6xl">
              A lâmina atravessa o retrato.
            </h2>
          </Shell>
          <div className="relative mx-auto mt-6 h-[58vh] w-full max-w-[1180px] bg-ink md:mt-8">
            <Image
              src={frames.before.src}
              alt={frames.before.alt}
              fill
              sizes="100vw"
              className="object-cover object-[center_18%]"
            />
            <div ref={curtainRef} className="absolute inset-0" style={{ clipPath: "inset(0 90% 0 0)" }}>
              <Image
                src={frames.after.src}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-[center_18%]"
              />
              <span className="absolute top-4 left-4 bg-charcoal/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-paper uppercase">
                Depois
              </span>
            </div>
            <span className="pointer-events-none absolute top-4 right-4 bg-charcoal/85 px-3 py-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-paper uppercase">
              Antes
            </span>
            <div
              ref={bladeRef}
              className="pointer-events-none absolute inset-y-0 left-[10%] -translate-x-1/2"
            >
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold" />
              <div className="absolute inset-y-3 left-1/2 w-12 -translate-x-1/2">
                <RazorBlade />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
