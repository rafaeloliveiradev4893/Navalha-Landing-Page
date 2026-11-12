"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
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
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { motion } from "@/lib/constants"
import { scissorsMotion } from "@/components/three/scissors-motion"
import { cn } from "cn"

const ScissorsStage = dynamic(() => import("@/components/three/ScissorsStage"), {
  ssr: false,
})

function subscribeWebgl(onChange: () => void) {
  const desktop = window.matchMedia("(min-width: 768px)")
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  desktop.addEventListener("change", onChange)
  reduced.addEventListener("change", onChange)
  return () => {
    desktop.removeEventListener("change", onChange)
    reduced.removeEventListener("change", onChange)
  }
}

function useWebglScissors() {
  return useSyncExternalStore(
    subscribeWebgl,
    () =>
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  )
}

function ServiceCard({
  service,
  className,
}: {
  service: (typeof servicos)[number]
  className?: string
}) {
  return (
    <Card
      className={cn(
        "rounded-none bg-charcoal text-paper ring-gold/35",
        service.id === "combo" && "md:col-span-2",
        className,
      )}
    >
      <CardHeader>
        <p className="text-[0.68rem] tracking-[0.18em] text-gold uppercase">
          {service.index}
        </p>
        <CardTitle className="font-serif text-4xl text-paper">{service.name}</CardTitle>
        <CardDescription className="text-base text-paper/70">
          {service.summary}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="max-w-2xl leading-relaxed text-paper/75">{service.description}</p>
      </CardContent>
      <CardFooter className="justify-between border-gold/25 bg-transparent text-paper">
        <span className="text-sm tracking-[0.08em] uppercase">{service.duration}</span>
        <span className="font-serif text-2xl text-gold tabular-nums">
          {formatPrice(service.price)}
        </span>
      </CardFooter>
    </Card>
  )
}

export function Servicos() {
  const zoneRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const leftBlade = useRef<HTMLDivElement>(null)
  const rightBlade = useRef<HTMLDivElement>(null)
  const indexRef = useRef<HTMLParagraphElement>(null)
  const [near, setNear] = useState(false)
  const webgl = useWebglScissors()

  useEffect(() => {
    const zone = zoneRef.current
    if (!zone) return
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry?.isIntersecting ?? false),
      { rootMargin: "200px" },
    )
    observer.observe(zone)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const zone = zoneRef.current
    const deck = cardsRef.current
    if (!zone || !deck) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    registerGsap()
    const cards = Array.from(deck.querySelectorAll<HTMLElement>("[data-service]"))

    const apply = (progress: number) => {
      const focus = progress * (servicos.length - 1)
      scissorsMotion.open = 0.08 + progress * 0.42
      const degrees = scissorsMotion.open * (180 / Math.PI)
      if (leftBlade.current) leftBlade.current.style.transform = `rotate(${degrees}deg)`
      if (rightBlade.current) rightBlade.current.style.transform = `rotate(${-degrees}deg)`
      const active = Math.round(focus)
      if (indexRef.current) {
        indexRef.current.textContent = `${servicos[active]?.index ?? "01"} / 04`
      }
      cards.forEach((card, index) => {
        const distance = index - focus
        const gap = Math.abs(distance)
        const presence = gap >= 0.5 ? 0 : 1 - gap / 0.5
        const x = distance > 0 ? (1 - presence) * 110 : (1 - presence) * -18
        card.style.visibility = presence < 0.04 ? "hidden" : "visible"
        card.style.opacity = String(presence)
        card.style.transform = `translate3d(${x}%, 0, 0)`
      })
    }

    apply(0)
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: zone,
        start: "top top",
        end: "bottom bottom",
        scrub: motion.scrub.scissors,
        onUpdate: (self) => apply(self.progress),
      })
    }, zone)

    return () => {
      context.revert()
      scissorsMotion.open = 0.08
    }
  }, [])

  return (
    <section id="servicos" className="bg-charcoal text-paper">
      <div className="services-static">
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
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Shell>
      </div>

      <div ref={zoneRef} className="services-pin relative h-[240vh] md:h-[280vh]">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <Shell className="grid w-full items-center gap-6 md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
            <div>
              <p className="text-[0.68rem] font-medium tracking-[0.22em] text-gold uppercase">
                02 — Serviços
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-none text-paper md:text-5xl">
                Um corte, um serviço.
              </h2>
              <p ref={indexRef} className="mt-4 text-sm tracking-[0.16em] text-gold uppercase">
                01 / 04
              </p>
              <div className="relative mx-auto mt-4 h-40 w-40 md:h-56 md:w-56">
                {webgl && near ? (
                  <ScissorsStage active={near} />
                ) : (
                  <div className="flex h-full items-center justify-center" aria-hidden="true">
                    <div className="relative h-36 w-28">
                      <div
                        ref={leftBlade}
                        className="absolute top-1/2 left-1/2 h-32 w-8 origin-center -translate-x-1/2 -translate-y-1/2"
                      >
                        <span className="absolute bottom-1/2 left-1/2 h-16 w-1.5 -translate-x-1/2 bg-[#eceff3]" />
                        <span className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-gold" />
                      </div>
                      <div
                        ref={rightBlade}
                        className="absolute top-1/2 left-1/2 h-32 w-8 origin-center -translate-x-1/2 -translate-y-1/2"
                      >
                        <span className="absolute bottom-1/2 left-1/2 h-16 w-1.5 -translate-x-1/2 bg-[#d5dbe2]" />
                        <span className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-[#e7c98a]" />
                      </div>
                      <div className="absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div ref={cardsRef} className="relative min-h-[300px] md:min-h-[340px]">
              {servicos.map((service) => (
                <div key={service.id} data-service className="service-card absolute inset-0">
                  <ServiceCard service={service} className="h-full md:col-span-1" />
                </div>
              ))}
            </div>
          </Shell>
        </div>
      </div>
    </section>
  )
}
