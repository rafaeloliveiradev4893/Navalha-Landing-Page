"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Shell } from "@/components/ui/Shell"
import { depoimentos, numeros } from "@/data/depoimentos"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { motion } from "@/lib/constants"
import { cn } from "cn"

function formatCount(id: string, progress: number) {
  const t = Math.min(1, Math.max(0, progress))
  if (id === "clientes") return `${Math.round(18 * t)} mil`
  if (id === "anos") return String(Math.round(12 * t))
  return (4.9 * t).toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}

function CombMark() {
  return (
    <svg viewBox="0 0 72 28" className="h-6 w-16" aria-hidden="true">
      <rect x="2" y="2" width="68" height="6" rx="1" fill="#c6a15a" />
      {Array.from({ length: 12 }, (_, index) => (
        <rect key={index} x={6 + index * 5} y="8" width="2" height="16" fill="#c6a15a" />
      ))}
    </svg>
  )
}

export function Depoimentos() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    registerGsap()
    const figures = Array.from(section.querySelectorAll<HTMLElement>("[data-count]"))
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.querySelector("[data-counts]") ?? section,
        start: "top 70%",
        end: "top 30%",
        scrub: motion.scrub.counters,
        onUpdate: (self) => {
          figures.forEach((figure, index) => {
            const value = figure.querySelector<HTMLElement>("[data-value]")
            const comb = figure.querySelector<HTMLElement>("[data-comb]")
            const id = figure.dataset.count ?? ""
            const start = index * 0.12
            const local = Math.min(1, Math.max(0, (self.progress - start) / 0.62))
            if (value) {
              value.textContent = formatCount(id, local)
              value.style.clipPath = `inset(0 ${(1 - local) * 100}% 0 0)`
            }
            if (comb) comb.style.left = `${local * 100}%`
          })
        },
      })
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section ref={sectionRef} id="depoimentos" className="bg-charcoal text-paper">
      <Shell className="py-20 md:py-28">
        <SectionHeading
          id="depoimentos-title"
          index="06"
          eyebrow="A casa em números"
          title="Quem senta, volta."
          lede="Doze anos de casa, dezoito mil cadeiras e uma nota que a gente não arredonda para cima."
          tone="dark"
        />
        <dl
          data-counts
          className="mt-12 grid gap-8 border-y border-gold/25 py-8 sm:grid-cols-3"
        >
          {numeros.map((item) => (
            <div key={item.id} data-count={item.id} className="relative">
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                {item.label}
              </dt>
              <dd className="relative mt-3 overflow-hidden">
                <span
                  data-value
                  className="count-value block font-serif text-5xl tracking-tight text-paper md:text-6xl"
                >
                  {item.value}
                </span>
                <span
                  data-comb
                  className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2"
                >
                  <CombMark />
                </span>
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
